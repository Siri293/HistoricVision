from .distance import calculate_distance


class NearbyService:

    def __init__(self):

        self.monuments = [
            {
                "name": "Charminar",
                "latitude": 17.3616,
                "longitude": 78.4747
            },
            {
                "name": "Golconda Fort",
                "latitude": 17.3833,
                "longitude": 78.4011
            },
            {
                "name": "Salar Jung Museum",
                "latitude": 17.3713,
                "longitude": 78.4804
            }
        ]

    def get_nearby_monuments(self, latitude, longitude):

        places = []

        for monument in self.monuments:

            distance = calculate_distance(
                latitude,
                longitude,
                monument["latitude"],
                monument["longitude"]
            )

            places.append({
                "name": monument["name"],
                "distance": distance
            })

        places.sort(key=lambda x: x["distance"])

        return places