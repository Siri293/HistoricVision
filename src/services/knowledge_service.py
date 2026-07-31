"""
HistoricVision Knowledge Service

Author  : Siri
Project : HistoricVision
Version : 1.0
"""

from src.database.crud import MonumentCRUD


class KnowledgeService:
    """
    Handles monument information retrieval.
    """

    def __init__(self):

        self.crud = MonumentCRUD()

    def get_monument(self, monument_name: str):

        monument = self.crud.get_monument(monument_name)

        if monument is None:

            return None

        return monument

    def get_all_monuments(self):

        return self.crud.get_all_monuments()