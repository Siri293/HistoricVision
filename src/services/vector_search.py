"""
Vector Search using Qdrant
"""

from sentence_transformers import SentenceTransformer
from qdrant_client import QdrantClient

# Load embedding model only once
model = SentenceTransformer("all-MiniLM-L6-v2")

# Connect to Qdrant
client = QdrantClient(
    host="localhost",
    port=6333
)

COLLECTION_NAME = "historicvision"


def search_monuments(
    query: str,
    limit: int = 3,
    threshold: float = 0.45
):
    """
    Search similar monuments using semantic search.

    Args:
        query: User question
        limit: Number of results
        threshold: Minimum similarity score

    Returns:
        List of matching monuments
    """

    # Generate query embedding
    query_vector = model.encode(query).tolist()

    # Search Qdrant
    results = client.query_points(
        collection_name=COLLECTION_NAME,
        query=query_vector,
        limit=limit
    )

    monuments = []

    # Compatible with newer qdrant-client versions
    points = results.points if hasattr(results, "points") else results

    for point in points:

        if point.score < threshold:
            continue

        payload = point.payload

        monuments.append(
            {
                "title": payload.get("title", ""),
                "summary": payload.get("summary", ""),
                "score": float(point.score)
            }
        )

    return monuments