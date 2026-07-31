from src.llm.rag_engine import RAGEngine


def main():

    rag = RAGEngine()

    while True:

        question = input("\nAsk: ")

        if question.lower() == "exit":
            break

        result = rag.ask(question)

        print("\n")
        print("=" * 70)

        print(result["answer"])

        print("=" * 70)


if __name__ == "__main__":
    main()