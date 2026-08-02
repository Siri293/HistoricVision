import json
from pathlib import Path


class WikipediaReader:

    def __init__(self):

        self.raw_folder = Path("knowledge/raw")

    def load_all(self):

        monuments = []

        for file in self.raw_folder.glob("*.json"):

            with open(file, "r", encoding="utf8") as f:

                data = json.load(f)

            monuments.append(data)

        return monuments

    def load_one(self, monument_name):

        file = self.raw_folder / f"{monument_name}.json"

        if not file.exists():
            return None

        with open(file, "r", encoding="utf8") as f:

            return json.load(f)