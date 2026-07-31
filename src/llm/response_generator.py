class ResponseGenerator:

    @staticmethod
    def format(answer, retrieved):

        return {

            "answer": answer,

            "sources": [

                {
                    "title": m["title"],
                    "score": round(m["score"], 3)
                }

                for m in retrieved

            ]

        }