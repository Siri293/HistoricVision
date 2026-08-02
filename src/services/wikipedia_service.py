import wikipediaapi

wiki = wikipediaapi.Wikipedia(
    language="en",
    user_agent="HistoricVisionAI/1.0 (Educational Project)"
)


def get_monument_info(monument_name: str):
    try:
        page = wiki.page(monument_name)

        if not page.exists():
            return None

        # Coordinates
        latitude = None
        longitude = None

        try:
            if hasattr(page, "coordinates") and page.coordinates:
                latitude = page.coordinates[0]
                longitude = page.coordinates[1]
        except Exception:
            pass

        return {
            "title": page.title,
            "summary": page.summary,
            "url": page.fullurl,
            "sections": [section.title for section in page.sections],
            "categories": list(page.categories.keys()),
            "text": page.text,
            "latitude": latitude,
            "longitude": longitude,
        }

    except Exception as e:
        print("Wikipedia Error:", e)

        # Don't crash the prediction endpoint
        return {
            "title": monument_name,
            "summary": "Wikipedia information is currently unavailable.",
            "url": "",
            "sections": [],
            "categories": [],
            "text": "",
            "latitude": None,
            "longitude": None,
        }