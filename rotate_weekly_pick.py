#!/usr/bin/env python3
"""
Pocket Cash Cards — Zero-Token Weekly Collector Pick Rotator
=============================================================
Rotates the featured "Packer's Pick of the Week" on pick.html and
assets/data/weekly_pick_current.json (which generate_order_insert.py
reads when printing physical eBay order inserts).

Run weekly via Windows Task Scheduler (Mondays 6:00 AM CT):
  G:\\Tools\\venv\\Scripts\\python.exe G:\\AI\\scratch\\pocketcash-site\\rotate_weekly_pick.py
"""

import argparse
import html
import json
import os
import re
import subprocess
import sys
from datetime import date, datetime
from pathlib import Path
from typing import Any, Dict, List, Optional

import requests

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

SITE_DIR = Path(__file__).resolve().parent
PICKS_PATH = SITE_DIR / "assets" / "data" / "weekly_picks.json"
CURRENT_PATH = SITE_DIR / "assets" / "data" / "weekly_pick_current.json"
PICK_HTML_PATH = SITE_DIR / "pick.html"
LOG_PATH = SITE_DIR / "rotate_weekly_pick.log"

MARKER_START = "<!-- WEEKLY_PICK_START -->"
MARKER_END = "<!-- WEEKLY_PICK_END -->"

HTTP_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "en-US,en;q=0.9",
}


def log(msg: str) -> None:
    stamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    line = f"[{stamp}] {msg}"
    print(line)
    try:
        with open(LOG_PATH, "a", encoding="utf-8") as f:
            f.write(line + "\n")
    except OSError:
        pass


def check_amazon_link_live(url: str) -> bool:
    """Verify Amazon product URL returns HTTP 200 and is not a 404/dog page."""
    try:
        resp = requests.get(url, headers=HTTP_HEADERS, timeout=10, allow_redirects=True)
        if resp.status_code != 200:
            return False
        if "Page Not Found" in resp.text[:4000]:
            return False
        return True
    except requests.RequestException:
        return False


def choose_pick(
    picks: List[Dict[str, Any]],
    start_date_str: str,
    forced_index: Optional[int] = None,
    verify_live: bool = True,
) -> tuple[int, Dict[str, Any]]:
    if not picks:
        raise RuntimeError("No picks found in weekly_picks.json")

    if forced_index is not None:
        base_idx = forced_index % len(picks)
    else:
        try:
            start_dt = date.fromisoformat(start_date_str)
        except ValueError:
            start_dt = date(2026, 12, 7)
        weeks_elapsed = max(0, (date.today() - start_dt).days // 7)
        base_idx = weeks_elapsed % len(picks)

    if not verify_live:
        return base_idx, picks[base_idx]

    for offset in range(len(picks)):
        idx = (base_idx + offset) % len(picks)
        cand = picks[idx]
        if check_amazon_link_live(cand["amazon_url"]):
            return idx, cand
        log(f"WARNING: Pick '{cand['id']}' failed live Amazon check; trying next pick.")

    log("WARNING: All picks failed live check (possible network block); keeping scheduled index.")
    return base_idx, picks[base_idx]


def render_pick_html(pick: Dict[str, Any], week_label: str) -> str:
    esc = html.escape
    return f"""    <!-- WEEKLY_PICK_START -->
    <article class="bg-brand-card rounded-3xl border border-brand-border shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
      <div class="md:col-span-5 bg-white p-8 flex items-center justify-center border-b md:border-b-0 md:border-r border-brand-border">
        <img src="{esc(pick['image'])}" alt="{esc(pick['title'])}" class="max-h-72 w-auto object-contain">
      </div>
      <div class="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
        <div class="space-y-3">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-[11px] font-black uppercase tracking-wider bg-brand-primary/15 text-brand-primary border border-brand-primary/30 px-3 py-1 rounded-full">
              {esc(week_label)}
            </span>
            <span class="text-[11px] font-black uppercase tracking-wider bg-amber-400/15 text-amber-300 border border-amber-400/30 px-3 py-1 rounded-full">
              {esc(pick['badge'])}
            </span>
            <span class="text-[11px] font-mono text-slate-400">{esc(pick['price_tier'])}</span>
          </div>
          <h2 class="text-2xl sm:text-3xl font-black text-white leading-tight">
            {esc(pick['title'])}
          </h2>
          <p class="text-xs sm:text-sm font-bold text-brand-cream">
            {esc(pick['subtitle'])}
          </p>
          <p class="text-sm text-slate-300 leading-relaxed">
            {esc(pick['why_we_use_it'])}
          </p>
          <div class="pt-3 border-t border-slate-800/80 text-xs text-slate-300">
            <strong class="text-white">Best for:</strong> {esc(pick['best_for'])}
          </div>
        </div>

        <div class="space-y-3 pt-2">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a href="{esc(pick['amazon_url'])}" target="_blank" rel="sponsored noopener noreferrer"
               class="inline-flex items-center justify-center gap-2 bg-[#FF9900] hover:bg-[#e68a00] text-slate-950 font-black text-sm py-3 px-4 rounded-xl shadow-lg transition transform active:scale-95">
              <span>Check Price on Amazon</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
            </a>
            <a href="{esc(pick['ebay_url'])}" target="_blank" rel="sponsored noopener noreferrer"
               class="inline-flex items-center justify-center gap-2 bg-[#0064D2] hover:bg-[#0053b3] text-white font-bold text-sm py-3 px-4 rounded-xl shadow-lg transition transform active:scale-95">
              <span>Compare on eBay</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
            </a>
          </div>
          <p class="text-[11px] text-slate-400">
            As an Amazon Associate and eBay Partner Network Affiliate, Pocket Cash earns from qualifying purchases.
          </p>
        </div>
      </div>
    </article>
    <!-- WEEKLY_PICK_END -->"""


def run_git(cmd: List[str]) -> subprocess.CompletedProcess:
    full_cmd = [cmd[0], "-c", "http.sslBackend=openssl", *cmd[1:]] if cmd and cmd[0] == "git" else cmd
    return subprocess.run(full_cmd, cwd=str(SITE_DIR), capture_output=True, text=True)


def main() -> int:
    parser = argparse.ArgumentParser(description="Rotate Pocket Cash Weekly Collector Pick")
    parser.add_argument("--index", type=int, help="Force specific 0-based pick index")
    parser.add_argument("--skip-verify", action="store_true", help="Skip live Amazon HTTP check")
    parser.add_argument("--no-push", action="store_true", help="Update local files without git commit/push")
    args = parser.parse_args()

    cfg = json.loads(PICKS_PATH.read_text(encoding="utf-8"))
    picks = cfg.get("picks", [])
    idx, pick = choose_pick(
        picks,
        cfg.get("rotation_start_date", "2026-12-07"),
        forced_index=args.index,
        verify_live=not args.skip_verify,
    )

    week_label = f"Week of {datetime.now().strftime('%b %d, %Y')}"
    current_payload = {
        "index": idx,
        "week_label": week_label,
        "updated_at": datetime.now().isoformat(timespec="seconds"),
        "pick_url": "https://getpocketcash.com/pick",
        **pick,
    }

    old_current = {}
    if CURRENT_PATH.exists():
        try:
            old_current = json.loads(CURRENT_PATH.read_text(encoding="utf-8"))
        except Exception:
            old_current = {}

    if old_current.get("id") == pick["id"] and CURRENT_PATH.exists() and args.index is None:
        log(f"Active pick unchanged: [{idx}] {pick['short_name']}")
        return 0

    CURRENT_PATH.write_text(json.dumps(current_payload, indent=2) + "\n", encoding="utf-8")

    html_src = PICK_HTML_PATH.read_text(encoding="utf-8")
    pattern = re.compile(
        rf"^\s*{re.escape(MARKER_START)}.*?{re.escape(MARKER_END)}",
        re.S | re.M,
    )
    if not pattern.search(html_src):
        raise RuntimeError(f"Markers {MARKER_START} / {MARKER_END} not found in {PICK_HTML_PATH}")

    new_block = render_pick_html(pick, week_label)
    PICK_HTML_PATH.write_text(pattern.sub(new_block, html_src, count=1), encoding="utf-8")
    log(f"Updated active pick -> [{idx}] {pick['short_name']} ({pick['amazon_asin']})")

    if not args.no_push:
        run_git(["git", "add", "pick.html", "assets/data/weekly_pick_current.json", "assets/data/weekly_picks.json"])
        commit_msg = f"Weekly Pick rotation: {pick['short_name']} [{date.today().isoformat()}]"
        res_commit = run_git(["git", "commit", "-m", commit_msg])
        if res_commit.returncode == 0:
            res_push = run_git(["git", "push", "origin", "main"])
            if res_push.returncode == 0:
                log("Git push succeeded; getpocketcash.com/pick updated.")
                idx_script = Path(r"G:\AI\scripts\submit_indexnow.py")
                if idx_script.exists():
                    subprocess.run([sys.executable, str(idx_script)], capture_output=True)
            else:
                log(f"WARNING: git push failed: {res_push.stderr.strip()}")
        else:
            log(f"Git commit skipped/notice: {res_commit.stdout.strip()} {res_commit.stderr.strip()}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
