class MetadataValidator:

    REQUIRED_FIELDS = [

        "title",
        "country",
        "state",
        "summary"

    ]

    def validate(self, metadata):

        for field in self.REQUIRED_FIELDS:

            if field not in metadata:

                metadata[field] = "Unknown"

            if metadata[field] == "":

                metadata[field] = "Unknown"

        return metadata