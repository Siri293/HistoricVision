"""
HistoricVision Embedding Generator

Author  : Siri
Project : HistoricVision
Version : 1.0
"""

import json
from pathlib import Path

from sentence_transformers import SentenceTransformer

ROOT = Path(__file__).resolve().parents[1]

INPUT_FILE = ROOT / "knowledge" / "cleaned" / "monuments.json"

OUTPUT_FOLDER = ROOT / "knowledge" / "embeddings"

OUTPUT_FOLDER.mkdir(parents=True, exist_ok=True)

OUTPUT_FILE = OUTPUT_FOLDER / "monument_embeddings.json"

print("=" * 70)
print("HistoricVision Embedding Generator")
print("=" * 70)

print("Loading embedding model...")

model = SentenceTransformer(
    "sentence-transformers/all-MiniLM-L6-v2"
)

print("✓ Model Loaded")

with open(INPUT_FILE, "r", encoding="utf-8") as f:

    monuments = json.load(f)

results = []

for monument in monuments:

    text = f"""
Title:
{monument["title"]}

Summary:
{monument["summary"]}

Categories:
{' '.join(monument["categories"])}

Sections:
{' '.join(monument["sections"])}
"""

    embedding = model.encode(
        text,
        normalize_embeddings=True
    )

    results.append({

        "model_label": monument["model_label"],

        "title": monument["title"],

        "summary": monument["summary"],

        "embedding": embedding.tolist()

    })

print()

print(f"Generated Embeddings : {len(results)}")

with open(
    OUTPUT_FILE,
    "w",
    encoding="utf-8"
) as f:

    json.dump(
        results,
        f,
        indent=4
    )

print()

print("Saved To")

print(OUTPUT_FILE)

print("=" * 70)