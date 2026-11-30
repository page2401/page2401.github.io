#!/usr/bin/env python3
"""
Automated Headless Chromium E2E & strictZeroCdn Regression Gate (page.2401.xyz)

Verifies:
1. All portal channels (/, /directory/, /workbench/, /observatory/ tabs, /converter/, /architecture/, /master/)
2. Theme switching (dark <-> light) & interactive Converter / Wizard / Workbench source shard loading
3. Every locally built subsite under sites/<id> (entry, 01-annotations, 03-math)
4. strictZeroCdn: ZERO cross-origin HTTP(S) requests, ZERO HTTP >= 400 responses, ZERO uncaught JS pageerrors
"""

import json
import os
import subprocess
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT_DIR = Path(__file__).resolve().parent.parent
PORT = int(os.environ.get("VERIFY_PORT", "4297"))
ORIGIN = f"http://localhost:{PORT}"
ALLOWED_HOSTS = {f"localhost:{PORT}", f"127.0.0.1:{PORT}"}


def parse_only_set() -> set[str] | None:
    for arg in sys.argv[1:]:
        if arg.startswith("--only="):
            items = [s.strip() for s in arg[len("--only=") :].split(",") if s.strip()]
            return set(items) if items else None
    return None


def build_subsite_url(base_path: str, route: str) -> str:
    prefix = base_path if base_path.endswith("/") else f"{base_path}/"
    clean_route = route.lstrip("/")
    return f"{ORIGIN}{prefix}{clean_route}"


def wait_for_server(timeout_sec: float = 8.0) -> None:
    deadline = time.monotonic() + timeout_sec
    last_err = None
    while time.monotonic() < deadline:
        try:
            with urllib.request.urlopen(f"{ORIGIN}/", timeout=1.0) as resp:
                if resp.status == 200:
                    return
        except Exception as err:  # noqa: BLE001
            last_err = err
        time.sleep(0.15)
    raise RuntimeError(f"Preview server at {ORIGIN} failed to start within {timeout_sec}s: {last_err}")


def main() -> int:
    only_set = parse_only_set()
    config_path = ROOT_DIR / "sites.config.json"
    config = json.loads(config_path.read_text(encoding="utf-8"))

    dist_index = ROOT_DIR / "dist" / "index.html"
    if not dist_index.is_file():
        print("[verify-zero-cdn] ERROR: dist/index.html missing. Run `npm run build` first.", file=sys.stderr)
        return 1

    env = os.environ.copy()
    env["PORT"] = str(PORT)
    server_proc = subprocess.Popen(
        ["node", "scripts/preview-all.mjs"],
        cwd=str(ROOT_DIR),
        env=env,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.PIPE,
    )

    failures: list[str] = []
    checked_routes = 0

    try:
        wait_for_server()

        # Pick a locally built subsite for live Workbench render/source verification (fallback to master)
        built_subsites = []
        for site in config.get("sites", []):
            if site.get("isMaster"):
                continue
            if only_set and site["id"] not in only_set:
                continue
            dist_dir = ROOT_DIR / site["distDir"]
            if (dist_dir / "index.html").is_file():
                built_subsites.append(site)

        sample_right = built_subsites[0]["id"] if built_subsites else "master"

        portal_routes = (
            []
            if only_set
            else [
                ("portal:home", f"{ORIGIN}/"),
                ("portal:directory", f"{ORIGIN}/directory/?wizard=1"),
                (
                    "portal:workbench-source",
                    f"{ORIGIN}/workbench/?left=master&right={sample_right}&doc=01-annotations&mode=source",
                ),
                (
                    "portal:workbench-render",
                    f"{ORIGIN}/workbench/?left=master&right={sample_right}&doc=01-annotations&mode=render",
                ),
                ("portal:observatory-heatmap", f"{ORIGIN}/observatory/"),
                ("portal:observatory-benchmark", f"{ORIGIN}/observatory/?tab=benchmark&sort=agent-asc"),
                ("portal:observatory-search", f"{ORIGIN}/observatory/?tab=search"),
                ("portal:observatory-dialects", f"{ORIGIN}/observatory/?tab=dialects"),
                ("portal:converter", f"{ORIGIN}/converter/?from=gfm&to=markdoc&preset=all"),
                ("portal:architecture", f"{ORIGIN}/architecture/"),
                ("master:index", f"{ORIGIN}/master/"),
                ("master:sites", f"{ORIGIN}/master/sites/"),
            ]
        )

        subsite_routes: list[tuple[str, str]] = []
        for site in built_subsites:
            sid = site["id"]
            base_path = site["basePath"]
            docs = site.get("docs", {})
            for ch_key in ("index", "01-annotations", "03-math", "04-directory", "05-code-blocks"):
                if ch_key in docs:
                    subsite_routes.append(
                        (f"subsite:{sid}:{ch_key}", build_subsite_url(base_path, docs[ch_key].get("route", "")))
                    )

        all_targets = portal_routes + subsite_routes
        print(
            f"[verify-zero-cdn] Auditing {len(portal_routes)} portal routes + "
            f"{len(subsite_routes)} routes across {len(built_subsites)} locally built subsites...",
            flush=True,
        )

        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True, args=["--disable-dev-shm-usage"])
            context = browser.new_context(viewport={"width": 1440, "height": 900})

            for idx, (label, url) in enumerate(all_targets):
                if idx > 0 and idx % 25 == 0:
                    context.close()
                    browser.close()
                    browser = p.chromium.launch(headless=True, args=["--disable-dev-shm-usage"])
                    context = browser.new_context(viewport={"width": 1440, "height": 900})

                checked_routes += 1
                ext_reqs: list[str] = []
                bad_statuses: list[str] = []
                page_errors: list[str] = []
                nav_err_msg: str | None = None

                for attempt in range(2):
                    ext_reqs.clear()
                    bad_statuses.clear()
                    page_errors.clear()
                    nav_err_msg = None
                    page = context.new_page()

                    def on_request(req, bucket=ext_reqs):
                        u = req.url
                        if u.startswith(("data:", "blob:", "about:")):
                            return
                        parsed = urllib.parse.urlparse(u)
                        if parsed.scheme in ("http", "https") and parsed.netloc not in ALLOWED_HOSTS:
                            bucket.append(u)

                    def on_response(resp, bucket=bad_statuses):
                        u = resp.url
                        if u.startswith(("data:", "blob:", "about:")):
                            return
                        if resp.status >= 400:
                            bucket.append(f"{resp.status} {u}")

                    def on_pageerror(err, bucket=page_errors):
                        bucket.append(str(err))

                    page.on("request", on_request)
                    page.on("response", on_response)
                    page.on("pageerror", on_pageerror)

                    try:
                        try:
                            page.goto(url, wait_until="load", timeout=15000)
                        except Exception as goto_err:  # noqa: BLE001
                            if "ERR_ABORTED" in str(goto_err):
                                page.wait_for_load_state("domcontentloaded", timeout=10000)
                            else:
                                raise
                        page.wait_for_timeout(250)

                        # Extra interactive smoke checks on key portal pages
                        if label == "portal:home":
                            theme_btn = page.locator("#theme-toggle-btn")
                            if theme_btn.count() > 0:
                                before = page.locator("html").get_attribute("data-theme")
                                theme_btn.click()
                                after = page.locator("html").get_attribute("data-theme")
                                if before == after:
                                    failures.append(f"[{label}] Theme toggle did not change html[data-theme] ({before})")
                        elif label == "portal:converter":
                            out_el = page.locator("#conv-output-textarea")
                            out_text = out_el.input_value(timeout=3000) if out_el.count() > 0 else ""
                            if "{% callout" not in out_text:
                                failures.append(f"[{label}] Converter failed to emit Markdoc callout tag")
                        break
                    except Exception as nav_err:  # noqa: BLE001
                        try:
                            page.close()
                        except Exception:  # noqa: BLE001
                            pass
                        if attempt == 0 and "crashed" in str(nav_err).lower():
                            try:
                                context.close()
                                browser.close()
                            except Exception:  # noqa: BLE001
                                pass
                            browser = p.chromium.launch(headless=True, args=["--disable-dev-shm-usage"])
                            context = browser.new_context(viewport={"width": 1440, "height": 900})
                            continue
                        nav_err_msg = f"[{label}] Navigation error on {url}: {nav_err}"
                        break
                    finally:
                        try:
                            if not page.is_closed():
                                page.close()
                        except Exception:  # noqa: BLE001
                            pass

                if nav_err_msg:
                    failures.append(nav_err_msg)
                if ext_reqs:
                    failures.append(f"[{label}] strictZeroCdn VIOLATION ({len(ext_reqs)} external requests): {ext_reqs[:5]}")
                if bad_statuses:
                    failures.append(f"[{label}] HTTP >= 400 assets ({len(bad_statuses)}): {bad_statuses[:5]}")
                if page_errors:
                    failures.append(f"[{label}] Uncaught JS pageerror: {page_errors[:3]}")

                status_mark = "✓" if not (nav_err_msg or ext_reqs or bad_statuses or page_errors) else "✗"
                print(f"  {status_mark} {label:<30} -> {url}", flush=True)

            context.close()
            browser.close()

    finally:
        server_proc.terminate()
        try:
            server_proc.wait(timeout=3)
        except subprocess.TimeoutExpired:
            server_proc.kill()

    if failures:
        print(f"\n[verify-zero-cdn] ✗ FAILED ({len(failures)} issues across {checked_routes} routes):", file=sys.stderr)
        for item in failures:
            print(f"  - {item}", file=sys.stderr)
        return 1

    print(
        f"\n[verify-zero-cdn] ✓ PASSED: {checked_routes} routes verified | "
        "0 external CDN/Font requests | 0 HTTP 4xx/5xx | 0 JS runtime errors."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
