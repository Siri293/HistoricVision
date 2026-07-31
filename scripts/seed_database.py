"""
HistoricVision Database Seeder

Author  : Siri
Project : HistoricVision
Version : 3.0
"""

import json
import sqlite3
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

DATABASE = ROOT / "database" / "historicvision.db"

INPUT = ROOT / "knowledge" / "cleaned" / "monuments.json"

connection = sqlite3.connect(DATABASE)

cursor = connection.cursor()

print("Creating fresh database...")

cursor.execute("DROP TABLE IF EXISTS monuments")

cursor.execute("""
CREATE TABLE monuments(

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    model_label TEXT UNIQUE,

    title TEXT,

    summary TEXT,

    url TEXT,

    latitude REAL,

    longitude REAL,

    categories TEXT,

    sections TEXT

)
""")

connection.commit()

print("✓ Table created")

with open(INPUT, "r", encoding="utf-8") as f:

    monuments = json.load(f)

inserted = 0

for monument in monuments:

    cursor.execute("""

    INSERT INTO monuments(

        model_label,
        title,
        summary,
        url,
        latitude,
        longitude,
        categories,
        sections

    )

    VALUES(?,?,?,?,?,?,?,?)

    """,

    (

        monument["model_label"],

        monument["title"],

        monument["summary"],

        monument["url"],

        monument["latitude"],

        monument["longitude"],

        json.dumps(monument["categories"]),

        json.dumps(monument["sections"])

    )

    )

    inserted += 1

connection.commit()

cursor.execute("SELECT COUNT(*) FROM monuments")

total = cursor.fetchone()[0]

connection.close()

print()
print("=" * 60)
print(f"Inserted : {inserted}")
print(f"Total Records : {total}")
print("=" * 60)