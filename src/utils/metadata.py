import json
from pathlib import Path

# Project root
ROOT = Path(__file__).resolve().parents[2]

METADATA_FILE = ROOT / "knowledge" / "cleaned" / "monuments.json"


def load_metadata():
    with open(METADATA_FILE, "r", encoding="utf-8") as f:
        return json.load(f)


MONUMENT_DATA = load_metadata()


def get_monument_info(monument_name: str):
    """
    Search monument information from the JSON list.
    """

    monument_name = monument_name.lower().strip()

    for monument in MONUMENT_DATA:

        title = monument.get("title", "").lower()

        if title == monument_name:
            return monument

    return {}