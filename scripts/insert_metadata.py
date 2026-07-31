import json
from pathlib import Path

from src.database.connection import DatabaseConnection

ROOT = Path(__file__).resolve().parents[1]

JSON_PATH = ROOT / "data" / "metadata" / "monuments.json"


def seed_database():

    db = DatabaseConnection()
    connection = db.connect()
    cursor = connection.cursor()

    with open(JSON_PATH, "r", encoding="utf-8") as file:
        monuments = json.load(file)

    inserted = 0

    for monument_name, info in monuments.items():

        cursor.execute(
            """
            INSERT OR IGNORE INTO monuments(
                monument_name,
                city,
                state,
                country,
                description,
                built_year,
                built_by,
                architecture,
                unesco,
                opening_time,
                entry_fee,
                latitude,
                longitude
            )
            VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)
            """,
            (
                monument_name,
                info.get("city"),
                info.get("state"),
                info.get("country"),
                info.get("description"),
                info.get("built_year"),
                info.get("built_by"),
                info.get("architectural_style"),
                int(info.get("unesco", False)),
                info.get("timings"),
                info.get("entry_fee"),
                info.get("latitude"),
                info.get("longitude"),
            ),
        )

        inserted += cursor.rowcount

    connection.commit()
    connection.close()

    print(f"✅ {inserted} monuments inserted successfully.")


if __name__ == "__main__":
    seed_database()