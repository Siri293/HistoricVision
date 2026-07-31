"""
HistoricVision Qdrant Uploader

Author  : Siri
Project : HistoricVision
Version : 2.0
"""

import json
from pathlib import Path

from qdrant_client import QdrantClient
from qdrant_client.models import (
    Distance,
    VectorParams,
    PointStruct,
)

# ==========================================================
# PATHS
# ==========================================================

ROOT = Path(__file__).resolve().parents[1]

INPUT_FILE = (
    ROOT
    / "knowledge"
    / "embeddings"
    / "monument_embeddings.json"
)

COLLECTION_NAME = "historicvision"

# ==========================================================
# CONNECT
# ==========================================================

print("=" * 70)
print("HistoricVision Qdrant Uploader")
print("=" * 70)

client = QdrantClient(
    url="http://localhost:6333"
)

print("✓ Connected to Qdrant")

# ==========================================================
# CREATE COLLECTION
# ==========================================================

collections = client.get_collections().collections

collection_names = [
    collection.name
    for collection in collections
]

if COLLECTION_NAME not in collection_names:

    client.create_collection(

        collection_name=COLLECTION_NAME,

        vectors_config=VectorParams(

            size=384,

            distance=Distance.COSINE

        )

    )

    print("✓ Collection Created")

else:

    print("✓ Collection Already Exists")

# ==========================================================
# LOAD EMBEDDINGS
# ==========================================================

with open(INPUT_FILE, "r", encoding="utf-8") as f:

    monuments = json.load(f)

print(f"\nLoaded Embeddings : {len(monuments)}")

# ==========================================================
# CREATE POINTS
# ==========================================================

points = []

for idx, monument in enumerate(monuments):

    points.append(

        PointStruct(

            id=idx,

            vector=monument["embedding"],

            payload={

                "model_label": monument["model_label"],

                "title": monument["title"],

                "summary": monument["summary"]

            }

        )

    )

# ==========================================================
# UPLOAD
# ==========================================================

client.upsert(

    collection_name=COLLECTION_NAME,

    wait=True,

    points=points

)

print("\n✓ Upload Complete")

print(f"Uploaded : {len(points)} monuments")

# ==========================================================
# VERIFY
# ==========================================================

collection_info = client.get_collection(COLLECTION_NAME)

print()

print("=" * 70)

print("Verification")

print("=" * 70)

print(f"Collection : {COLLECTION_NAME}")

print(f"Vectors    : {collection_info.points_count}")

print("=" * 70)