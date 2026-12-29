# Eliška Brno B: historie týmu

Interaktivní přehled futsalového týmu Eliška Brno B od sezóny 2017/18 do 2026/27: 227 zápasů, góly a karty hráčů, bilance se soupeři a ligové tabulky. Stav k 29. 12. 2026.

## Jak přehled otevřít

Webová stránka: https://lama9zvaraj.github.io/Eliska-B-futsal/

Bez internetu: stáhni [`index.html`](index.html) (tlačítko „Download raw file“) a otevři ho v prohlížeči. Všechno je v jednom souboru.

## Co je v repozitáři

| Cesta | Obsah |
|---|---|
| `index.html` | hotový přehled, vzniká skriptem `sestav.py` |
| `data/zapasy.csv` | zápasy Elišky B |
| `data/goly.csv` | střelci v jednotlivých zápasech |
| `data/hraci.csv` | góly a karty hráčů za sezónu |
| `data/tabulky.csv` | ligové tabulky |
| `src/` | stránka, vzhled a práce s daty |
| `vendor/` | knihovna [D3](https://d3js.org) 7.9.0 (licence ISC) |

## Jak data upravit

Změň soubory v `data/` a spusť `python3 sestav.py`. Skript potřebuje jen Python 3 a přepíše `index.html`.

## Odkud data jsou

Sezóny 2017/18 až 2024/25 pocházejí ze zpravodajů na futsalbrno2.cz, sezóny 2025/26 a 2026/27 z fotbal.cz.

- Chybí výsledky šesti zápasů: 2022/23 dvakrát Slavoj a Žab. Vlci C, 2024/25 Attack a Red Devils.
- U starších sezón je datum dnem vydání zpravodaje, ne dnem zápasu.
- Zpravodaje uvádějí střelce většinou jen příjmením. Křestní jména jsou doplněná podle soupisek, takže u jmenovců může jít o jiného člověka.
- V posledních dvou sezónách jsou góly hráčů až na jeden zápas známé jen jako součet za sezónu.
