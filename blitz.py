#!/usr/bin/env python3
"""Minimal client for the BlitzAPI (https://api.blitz-api.ai).

Auth: every request sends an `x-api-key` header.
Docs: https://docs.blitz-api.ai/

Usage:
    export BLITZ_API_KEY=blitz-xxxx
    python3 blitz.py key-info
    python3 blitz.py email --linkedin https://www.linkedin.com/in/some-person
    python3 blitz.py people --company https://www.linkedin.com/company/acme --title CEO
    python3 blitz.py raw POST /v2/enrichment/email '{"person_linkedin_url": "..."}'
"""
import argparse
import json
import os
import sys
import urllib.error
import urllib.request

BASE_URL = "https://api.blitz-api.ai"


def call(method: str, path: str, body: dict | None = None) -> tuple[int, dict | str]:
    key = os.environ.get("BLITZ_API_KEY")
    if not key:
        sys.exit("error: set BLITZ_API_KEY in your environment first")

    url = BASE_URL + path
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(url, data=data, method=method)
    req.add_header("x-api-key", key)
    req.add_header("Content-Type", "application/json")
    req.add_header("Accept", "application/json")

    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            raw = resp.read().decode()
            try:
                return resp.status, json.loads(raw)
            except json.JSONDecodeError:
                return resp.status, raw
    except urllib.error.HTTPError as e:
        raw = e.read().decode()
        try:
            return e.code, json.loads(raw)
        except json.JSONDecodeError:
            return e.code, raw
    except urllib.error.URLError as e:
        sys.exit(f"network error reaching {url}: {e.reason}")


def main() -> None:
    p = argparse.ArgumentParser(description="BlitzAPI CLI")
    sub = p.add_subparsers(dest="cmd", required=True)

    sub.add_parser("key-info", help="GET /v2/account/key-info — check the key is active")

    e = sub.add_parser("email", help="POST /v2/enrichment/email")
    e.add_argument("--linkedin", required=True, help="person_linkedin_url")

    pe = sub.add_parser("people", help="POST /v2/search/people")
    pe.add_argument("--company", required=True, help="company_linkedin_url")
    pe.add_argument("--title", help="include_title")

    r = sub.add_parser("raw", help="arbitrary call")
    r.add_argument("method")
    r.add_argument("path")
    r.add_argument("body", nargs="?", default=None, help="JSON string")

    args = p.parse_args()

    if args.cmd == "key-info":
        status, out = call("GET", "/v2/account/key-info")
    elif args.cmd == "email":
        status, out = call("POST", "/v2/enrichment/email",
                           {"person_linkedin_url": args.linkedin})
    elif args.cmd == "people":
        body: dict = {"company_linkedin_url": args.company}
        if args.title:
            body["include_title"] = args.title
        status, out = call("POST", "/v2/search/people", body)
    elif args.cmd == "raw":
        body = json.loads(args.body) if args.body else None
        status, out = call(args.method.upper(), args.path, body)
    else:  # pragma: no cover
        p.error("unknown command")

    print(f"HTTP {status}")
    print(json.dumps(out, indent=2) if isinstance(out, (dict, list)) else out)


if __name__ == "__main__":
    main()
