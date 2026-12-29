#!/usr/bin/env python3
"""Sestaví index.html z data/*.csv, src/ a vendor/. Spuštění: python3 sestav.py"""
import csv
import json
from pathlib import Path

KOREN = Path(__file__).resolve().parent


def cti(cesta):
    return (KOREN / cesta).read_text(encoding="utf-8")


data = {}
for soubor in sorted((KOREN / "data").glob("*.csv")):
    with soubor.open(encoding="utf-8", newline="") as f:
        data[soubor.stem] = [{k: v or None for k, v in r.items()} for r in csv.DictReader(f)]

# "</" by uvnitř <script> mohlo stránku předčasně ukončit
data_js = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")

stranka = f"""<!DOCTYPE html>
<html lang="cs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Eliška Brno B: historie týmu</title>
<style>
{cti("src/styl.css")}</style>
<script>{cti("vendor/d3.min.js")}</script>
<script>window.DATA={data_js};</script>
<script>
{cti("src/dash.js")}</script>
</head>
<body>
<main>
{cti("src/prehled.html")}
</main>
</body>
</html>
"""
(KOREN / "index.html").write_text(stranka, encoding="utf-8")
print("index.html:", ", ".join(f"{k} {len(v)}" for k, v in data.items()))
