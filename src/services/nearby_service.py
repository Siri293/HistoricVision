import requests

HEADERS = {
    "User-Agent": "HistoricVisionAI/1.0"
}


def get_coordinates(monument_name: str):
    url = "https://nominatim.openstreetmap.org/search"

    params = {
        "q": monument_name,
        "format": "json",
        "limit": 1
    }

    try:
        response = requests.get(
            url,
            params=params,
            headers=HEADERS,
            timeout=15
        )

        response.raise_for_status()

        data = response.json()

        if not data:
            return None

        return (
            float(data[0]["lat"]),
            float(data[0]["lon"])
        )

    except Exception as e:
        print("Coordinate Error:", e)
        return None


def get_nearby_monuments(monument_name: str, radius=10000):

    coords = get_coordinates(monument_name)

    print("Coordinates:", coords)

    if coords is None:
        return []

    lat, lon = coords

    print("Latitude:", lat)
    print("Longitude:", lon)

    overpass_query = f"""
[out:json][timeout:25];

(
  node(around:{radius},{lat},{lon});
  way(around:{radius},{lat},{lon});
  relation(around:{radius},{lat},{lon});
);

out tags center;
"""

    try:

        response = requests.post(
            "https://overpass-api.de/api/interpreter",
            data=overpass_query,
            headers=HEADERS,
            timeout=30
        )

        response.raise_for_status()

        data = response.json()

        print("Elements Found:", len(data.get("elements", [])))

    except Exception as e:
        print("Overpass Error:", e)
        return []

    places = []

    for item in data.get("elements", []):

        tags = item.get("tags", {})

        if "name" not in tags:
            continue

        if (
            "historic" in tags
            or tags.get("tourism") in ["attraction", "museum", "artwork"]
            or "heritage" in tags
        ):

            places.append({
                "name": tags["name"],
                "type": tags.get("historic", tags.get("tourism", "Unknown")),
                "latitude": item.get("lat", item.get("center", {}).get("lat")),
                "longitude": item.get("lon", item.get("center", {}).get("lon"))
            })

    # Remove duplicates
    unique_places = []
    seen = set()

    for place in places:
        if place["name"] not in seen:
            seen.add(place["name"])
            unique_places.append(place)

    print("Nearby Places:", len(unique_places))

    return unique_places