import sqlite3
from pathlib import Path

# Database path
DB_PATH = Path("database/historicvision.db")

# Connect to database
connection = sqlite3.connect(DB_PATH)

cursor = connection.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS monuments(

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    monument_name TEXT NOT NULL,

    city TEXT,

    state TEXT,

    country TEXT,

    description TEXT,

    built_year TEXT,

    built_by TEXT,

    dynasty TEXT,

    architecture TEXT,

    unesco INTEGER,

    opening_time TEXT,

    closing_time TEXT,

    entry_fee TEXT,

    latitude REAL,

    longitude REAL,

    image_url TEXT

)
""")

connection.commit()

connection.close()

print("✅ HistoricVision database created successfully!")