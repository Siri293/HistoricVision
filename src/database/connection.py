"""
HistoricVision Database Connection

Author  : Siri
Project : HistoricVision
Version : 1.0
"""

import sqlite3
from pathlib import Path


ROOT = Path(__file__).resolve().parents[2]

DATABASE_PATH = ROOT / "database" / "historicvision.db"


class DatabaseConnection:

    def __init__(self):

        self.connection = None

    def connect(self):

        if self.connection is None:

            self.connection = sqlite3.connect(DATABASE_PATH)

            self.connection.row_factory = sqlite3.Row

        return self.connection

    def cursor(self):

        return self.connect().cursor()

    def commit(self):

        self.connection.commit()

    def close(self):

        if self.connection:

            self.connection.close()

            self.connection = None