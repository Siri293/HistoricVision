from math import radians, sin, cos, sqrt, atan2

EARTH_RADIUS = 6371.0  # kilometers


def calculate_distance(lat1, lon1, lat2, lon2):
    """
    Calculate distance between two GPS coordinates
    using Haversine Formula.
    """

    lat1 = radians(lat1)
    lon1 = radians(lon1)

    lat2 = radians(lat2)
    lon2 = radians(lon2)

    dlat = lat2 - lat1
    dlon = lon2 - lon1

    a = (
        sin(dlat / 2) ** 2
        + cos(lat1) * cos(lat2) * sin(dlon / 2) ** 2
    )

    c = 2 * atan2(sqrt(a), sqrt(1 - a))

    return round(EARTH_RADIUS * c, 2)


def is_nearby(distance, radius=10):
    """
    Check whether a place lies inside
    the given radius.
    """

    return distance <= radius