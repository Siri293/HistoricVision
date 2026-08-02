import requests


class WikidataService:

    ENDPOINT = "https://query.wikidata.org/sparql"

    def search_entity(self, title: str):

        query = f"""
        SELECT ?item WHERE {{
          ?item rdfs:label "{title}"@en.
        }}
        LIMIT 1
        """

        response = requests.get(
            self.ENDPOINT,
            params={
                "query": query,
                "format": "json"
            },
            headers={
                "User-Agent": "HistoricVision/1.0"
            }
        )

        return response.json()