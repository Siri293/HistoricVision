"""
HistoricVision Database Models

Author  : Siri
Project : HistoricVision
Version : 1.0
"""


MONUMENT_TABLE = """
CREATE TABLE IF NOT EXISTS monuments(

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    monument_name TEXT UNIQUE NOT NULL,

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

);
"""