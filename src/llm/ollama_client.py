import ollama


class OllamaClient:
    """
    Wrapper for communicating with the local Ollama model.
    """

    def __init__(self, model_name: str = "llama3.2"):
        self.model_name = model_name

    def generate(self, prompt: str) -> str:
        """
        Generate a response from the local Llama model.
        """

        response = ollama.chat(
            model=self.model_name,
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ]
        )

        return response["message"]["content"]