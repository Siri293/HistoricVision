"""
HistoricVision CRUD Operations

Author  : Siri
Project : HistoricVision
Version : 1.0
"""

from src.database.connection import DatabaseConnection


class MonumentCRUD:

    def __init__(self):

        self.db = DatabaseConnection()

    def get_monument(self, monument_name):

        cursor = self.db.cursor()

        cursor.execute(
            """
            SELECT *
            FROM monuments
            WHERE monument_name = ?
            """,
            (monument_name,)
        )

        row = cursor.fetchone()

        if row is None:

            return None

        return dict(row)

    def get_all_monuments(self):

        cursor = self.db.cursor()

        cursor.execute(
            """
            SELECT *
            FROM monuments
            ORDER BY monument_name
            """
        )

        rows = cursor.fetchall()

        return [dict(row) for row in rows]