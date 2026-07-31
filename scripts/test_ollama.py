from src.llm.ollama_client import OllamaClient


def main():
    llm = OllamaClient()

    prompt = """
    Tell me about the Taj Mahal in 5 lines.
    """

    answer = llm.generate(prompt)

    print("\n")
    print("=" * 70)
    print(answer)
    print("=" * 70)


if __name__ == "__main__":
    main()