#!/usr/bin/env python3
"""Télécharge des photos d'architecture espagnole depuis Wikimedia Commons.

Utilisé pour les visuels de démonstration de la page d'accueil.
Les licences et auteurs sont écrits dans /tmp/spain/meta.txt et doivent
être reportés dans public/images/CREDITS.md.

Usage : python3 scripts/fetch-photos.py
"""

import json
import re
import subprocess
import urllib.parse

UA = "IberiaNomadSite/1.0 (contact: info@bananagrowthgroup.com)"


def http_get(url: str, timeout: str = "60") -> bytes:
    """GET via curl (TLS fiable sur macOS, contrairement au ssl de python3)."""
    result = subprocess.run(
        [
            "curl",
            "-sSL",
            "--fail",
            "--max-time",
            timeout,
            "-A",
            UA,
            "--",
            url,
        ],
        capture_output=True,
        check=True,
    )
    return result.stdout

# (clé, requête de recherche, mots-clés de filtrage des titres)
QUERIES = [
    ("valencia", "Ciudad de las Artes y las Ciencias Valencia", ("Hemisf", "Ciudad")),
    ("madrid", "Cuatro Torres Business Area Madrid", ("Cuatro", "torres")),
    ("barcelona", "Sagrada Familia Barcelona exterior", ("Sagrada", "P1170687")),
]


def search(query: str) -> dict:
    params = {
        "action": "query",
        "format": "json",
        "prop": "imageinfo",
        "iiprop": "url|extmetadata|mime",
        "iiurlwidth": "1920",
        "generator": "search",
        "gsrnamespace": "6",
        "gsrlimit": "8",
        "gsrsearch": query + " filetype:bitmap",
    }
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    return json.loads(http_get(url, timeout="30"))


def clean_html(value: str) -> str:
    return re.sub(r"<[^>]+>", "", value).strip()


def main() -> None:
    meta_lines = []
    for key, query, keywords in QUERIES:
        try:
            data = search(query)
        except Exception as error:  # noqa: BLE001 — script utilitaire
            print(f"{key} SEARCH_FAIL {error}")
            continue

        pages = sorted(
            data.get("query", {}).get("pages", {}).values(),
            key=lambda page: page.get("index", 99),
        )
        picked = False
        # 1er passage : titre correspondant ; 2e passage : premier bitmap JPEG.
        for strict in (True, False):
            if picked:
                break
            for page in pages:
                title = page.get("title", "")
                info = (page.get("imageinfo") or [{}])[0]
                thumb = info.get("thumburl", "")
                mime = info.get("mime", "")
                if not thumb or mime not in ("image/jpeg", "image/png"):
                    continue
                if strict and not any(word in title for word in keywords):
                    continue
                try:
                    payload = http_get(thumb, timeout="90")
                    if len(payload) < 30_000:
                        continue
                    with open(f"/tmp/spain/{key}.jpg", "wb") as handle:
                        handle.write(payload)
                except Exception as error:  # noqa: BLE001
                    print(f"{key} DL_FAIL {error}")
                    continue
                ext = info.get("extmetadata", {})
                artist = clean_html(ext.get("Artist", {}).get("value", "?")) or "?"
                license_ = ext.get("LicenseShortName", {}).get("value", "?")
                meta_lines.append(
                    f"{key}|{title}|{artist}|{license_}|{info.get('descriptionurl', '')}"
                )
                print(f"{key} OK {title}")
                picked = True
                break
        if not picked:
            print(f"{key} MISSING")

    with open("/tmp/spain/meta.txt", "w", encoding="utf-8") as handle:
        handle.write("\n".join(meta_lines) + "\n")


if __name__ == "__main__":
    main()