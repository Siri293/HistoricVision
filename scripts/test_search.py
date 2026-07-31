from src.services.vector_search import search_monuments

query = input("Ask a question: ")

results = search_monuments(query)

print()

for monument in results:

    print("=" * 60)

    print(monument["title"])

    print()

    print(monument["score"])

    print()

    print(monument["summary"][:400])