import json
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parents[2]

METADATA_FILE = BASE_DIR / "knowledge" / "cleaned" / "metadata.json"

with open(METADATA_FILE, "r", encoding="utf-8") as f:
    METADATA = json.load(f)


def get_metadata(monument: str):
    monument = monument.lower().strip()

    for item in METADATA:
        if item["model_label"].lower() == monument:
            return item

    return {}