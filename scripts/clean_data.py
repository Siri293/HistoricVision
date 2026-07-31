"""
HistoricVision Data Cleaner

Author  : Siri
Project : HistoricVision
Version : 1.0
"""

import json
from pathlib import Path

# --------------------------------------------------
# Paths
# --------------------------------------------------

ROOT = Path(__file__).resolve().parents[1]

RAW_FOLDER = ROOT / "knowledge" / "raw"

CLEAN_FOLDER = ROOT / "knowledge" / "cleaned"

CLEAN_FOLDER.mkdir(exist_ok=True)

OUTPUT_FILE = CLEAN_FOLDER / "monuments.json"


# --------------------------------------------------
# Clean One Monument
# --------------------------------------------------

def clean_monument(data):

    monument = {

        "model_label": data.get("model_label", ""),

        "title": data.get("title", ""),

        "summary": data.get("summary", ""),

        "url": data.get("url", ""),

        "categories": data.get("categories", []),

        "sections": data.get("sections", []),

        "latitude": None,

        "longitude": None

    }

    coordinates = data.get("coordinates", {})

    if coordinates:

        monument["latitude"] = coordinates.get("latitude")

        monument["longitude"] = coordinates.get("longitude")

    return monument


# --------------------------------------------------
# Main
# --------------------------------------------------

def main():

    monuments = []

    files = sorted(RAW_FOLDER.glob("*.json"))

    print("=" * 60)

    print(f"Found {len(files)} raw files")

    print("=" * 60)

    for file in files:

        with open(file, "r", encoding="utf-8") as f:

            raw = json.load(f)

        monuments.append(clean_monument(raw))

        print(f"✅ {file.stem}")

    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:

        json.dump(

            monuments,

            f,

            indent=4,

            ensure_ascii=False

        )

    print()

    print("=" * 60)

    print(f"Saved {len(monuments)} monuments")

    print(OUTPUT_FILE)

    print("=" * 60)


if __name__ == "__main__":

    main()