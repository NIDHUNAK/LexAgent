import faiss
import pickle
import numpy as np
from sentence_transformers import SentenceTransformer
from google import genai


# Load FAISS database
index = faiss.read_index("vectorstore/legal_docs.index")

# Load stored document chunks
with open("vectorstore/chunks.pkl", "rb") as f:
    chunks = pickle.load(f)


print("Loading LexAgent RAG...")

# Same embedding model used while creating vector store
embedding_model = SentenceTransformer("all-MiniLM-L6-v2")

# Gemini client reads GEMINI_API_KEY
client = genai.Client()


while True:

    question = input("\nAsk LexAgent (type 'exit' to stop): ")

    if question.lower() == "exit":
        print("LexAgent stopped.")
        break

    # Convert question into embedding
    question_embedding = embedding_model.encode(
        [question],
        convert_to_numpy=True
    )

    question_embedding = np.asarray(
        question_embedding,
        dtype="float32"
    )

    # Retrieve top relevant chunks
    k = min(3, len(chunks))

    distances, indices = index.search(
        question_embedding,
        k
    )

    retrieved_chunks = [
        chunks[i]
        for i in indices[0]
        if i != -1
    ]

    # Combine retrieved chunks
    context = "\n\n---\n\n".join(retrieved_chunks)

    # RAG prompt
    prompt = f"""
You are LexAgent, an AI legal document assistant.

Answer the user's question using ONLY the document context below.

Do not invent information.

If the answer is not available in the context, say:
"This information is not specified in the document."

Explain the answer in simple language.

You provide legal information and document analysis,
not professional legal advice.

DOCUMENT CONTEXT:

{context}

USER QUESTION:

{question}

ANSWER:
"""

    try:

        response = client.models.generate_content(
            model="gemini-3.6-flash",
            contents=prompt
        )

        print("\n===== LEXAGENT ANSWER =====\n")

        print(response.text)

        print("\nAI-generated explanation — not legal advice.")

    except Exception as e:

        print("\nGemini error:")
        print(e)