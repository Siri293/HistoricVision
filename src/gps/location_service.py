class LocationService:

    def validate_coordinates(self, latitude, longitude):

        if latitude < -90 or latitude > 90:
            raise ValueError("Invalid Latitude")

        if longitude < -180 or longitude > 180:
            raise ValueError("Invalid Longitude")

        return True

    def create_location(self, latitude, longitude):

        self.validate_coordinates(latitude, longitude)

        return {
            "latitude": latitude,
            "longitude": longitude
        }