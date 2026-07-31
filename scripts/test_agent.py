from src.llm.historicvision_agent import HistoricVisionAgent

agent = HistoricVisionAgent()

print("=" * 70)
print("HistoricVision AI Agent")
print("=" * 70)

while True:

    question = input("\nYou: ")

    if question.lower() in ["exit", "quit"]:

        break

    response = agent.chat(question)

    print("\nHistoricVision:\n")

    print(response["answer"])

    print("\nSources:")

    for source in response["sources"]:

        print(
            f"- {source['title']} "
            f"(score={source['score']})"
        )