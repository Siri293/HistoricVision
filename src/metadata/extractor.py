import re


class MetadataExtractor:

    def extract(self, monument):

        summary = monument.get("summary", "")

        data = {
            "title": monument.get("title", ""),
            "model_label": monument.get("model_label", ""),
            "summary": summary,
            "url": monument.get("url", ""),
            "categories": monument.get("categories", []),
            "sections": monument.get("sections", []),
            "coordinates": monument.get("coordinates", {})
        }

        data["country"] = self.extract_country(summary)
        data["state"] = self.extract_state(summary)

        return data

    def extract_country(self, text):

        if "India" in text:
            return "India"

        return "Unknown"

    def extract_state(self, text):

        states = [
            "Telangana",
            "Maharashtra",
            "Delhi",
            "Rajasthan",
            "Tamil Nadu",
            "Karnataka",
            "Uttar Pradesh",
            "Madhya Pradesh",
            "Goa",
            "Jammu and Kashmir"
        ]

        for state in states:
            if state in text:
                return state

        return "Unknown"