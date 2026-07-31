"""
HistoricVision Monument Data Collector

Author  : Siri
Project : HistoricVision
Version : 3.0
"""

import json
from pathlib import Path

import wikipediaapi
from tqdm import tqdm


# ============================================================
# PATHS
# ============================================================

ROOT = Path(__file__).resolve().parents[1]

KNOWLEDGE = ROOT / "knowledge"

RAW_FOLDER = KNOWLEDGE / "raw"

RAW_FOLDER.mkdir(parents=True, exist_ok=True)

MONUMENT_LIST = KNOWLEDGE / "monument_list.json"

WIKI_MAPPING = KNOWLEDGE / "wikipedia_mapping.json"

FAILED_FILE = KNOWLEDGE / "failed_downloads.json"


# ============================================================
# WIKIPEDIA
# ============================================================

wiki = wikipediaapi.Wikipedia(
    language="en",
    user_agent="HistoricVision/1.0 (historicvision@example.com)"
)


# ============================================================
# LOAD JSON
# ============================================================

def load_json(path):

    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


# ============================================================
# SAVE JSON
# ============================================================

def save_json(path, data):

    with open(path, "w", encoding="utf-8") as f:

        json.dump(
            data,
            f,
            indent=4,
            ensure_ascii=False
        )


# ============================================================
# FETCH PAGE
# ============================================================

def fetch_page(title):

    page = wiki.page(title)

    if not page.exists():
        return None

    monument = {

        "title": page.title,

        "summary": page.summary,

        "url": page.fullurl,

        "categories": sorted(
            list(page.categories.keys())
        ),

        "sections": [
            section.title
            for section in page.sections
        ],

        "coordinates": {}
    }

    try:

        if page.coordinates:

            monument["coordinates"] = {

                "latitude": page.coordinates.lat,

                "longitude": page.coordinates.lon
            }

    except Exception:
        pass

    return monument


# ============================================================
# MAIN
# ============================================================

def main():

    monuments = load_json(MONUMENT_LIST)

    mapping = load_json(WIKI_MAPPING)

    failed = []

    downloaded = 0

    print("=" * 60)
    print("HistoricVision Monument Collector")
    print("=" * 60)
    print(f"Monuments : {len(monuments)}")
    print()

    for monument in tqdm(monuments):

        wikipedia_title = mapping.get(monument, monument)

        data = fetch_page(wikipedia_title)

        if data is None:

            print(f"❌ {monument}")

            failed.append(monument)

            continue

        data["model_label"] = monument

        data["wikipedia_title"] = wikipedia_title

        filename = monument.replace(" ", "_") + ".json"

        save_json(
            RAW_FOLDER / filename,
            data
        )

        downloaded += 1

        print(f"✅ {monument}")

    save_json(FAILED_FILE, failed)

    print()
    print("=" * 60)
    print(f"Downloaded : {downloaded}")
    print(f"Failed     : {len(failed)}")
    print("=" * 60)

    if failed:

        print("\nFailed Monuments")

        for item in failed:

            print("-", item)

        print("\nSaved to:")
        print(FAILED_FILE)


# ============================================================
# ENTRY
# ============================================================

if __name__ == "__main__":

    main()