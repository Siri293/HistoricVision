"""
Conversation Memory for HistoricVision
"""

from collections import deque


class ConversationMemory:

    def __init__(self, max_history=10):
        self.history = deque(maxlen=max_history)

    def add(self, role: str, message: str):
        self.history.append(
            {
                "role": role,
                "content": message
            }
        )

    def get_messages(self):
        return list(self.history)

    def clear(self):
        self.history.clear()