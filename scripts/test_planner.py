from src.llm.planner import Planner

question = input("Question: ")

print()

print("Intent:")

print(Planner.detect(question))

print()

print("Entities:")

print(Planner.extract_entities(question))