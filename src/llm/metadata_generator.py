import json
from unittest import result
import requests


class MetadataGenerator:

    def __init__(self):

        self.url = "http://localhost:11434/api/generate"

        self.model = "llama3.2:latest"

    def generate(self, monument_json):

        prompt = f"""
You are an expert historian.

Read the following monument data.

Return ONLY valid JSON.

Fill missing values as "Unknown".

Use this format exactly:

{{
    "country":"",
    "state":"",
    "city":"",
    "latitude":0,
    "longitude":0,
    "builder":"",
    "year_built":"",
    "architecture":"",
    "dynasty":"",
    "religion":"",
    "unesco":false,
    "opening_time":"",
    "closing_time":"",
    "closed_on":"",
    "indian_fee":"",
    "foreign_fee":"",
    "visit_duration":"",
    "best_season":"",
    "nearest_airport":"",
    "nearest_station":"",
    "nearby_places":[],
    "history":"",
    "facts":[]
}}

Monument Data:

{json.dumps(monument_json, indent=2)}
"""

        response = requests.post(
            self.url,
            json={
                "model": self.model,
                "prompt": prompt,
                "stream": False
            }
        )

        result = response.json()["response"]
 
        print("=" * 80)
        print(result)
        print("=" * 80)

        return json.loads(result)