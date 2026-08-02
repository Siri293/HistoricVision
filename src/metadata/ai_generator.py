import requests


class AIGenerator:

    def __init__(self):

        self.url = "http://localhost:11434/api/generate"

        self.model = "llama3.2:latest"

    def generate(self, monument):

        prompt = f"""
You are a historian.

Based on the following monument summary,
return ONLY the following information.

History:

Interesting Facts:

Visit Duration:

Best Season:

Nearby Attractions:

Summary:

{monument["summary"]}

Do NOT write markdown.
Do NOT write JSON.
Only plain text.
"""

        response = requests.post(

            self.url,

            json={

                "model": self.model,

                "prompt": prompt,

                "stream": False

            }

        )

        return response.json()["response"]