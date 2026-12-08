import faiss
import pickle
import numpy as np
from sentence_transformers import SentenceTransformer


# -------------------------
# 1. Load FAISS index
# -------------------------

index = faiss.read_index("vectorstore/legal_docs.index")


# -------------------------
# 2. Load original chunks
# -------------------------

with open("vectorstore/chunks.pkl", "rb") as f:
    chunks = pickle.load(f)


# -------------------------
# 3. Load same embedding model
# -------------------------

print("Loading embedding model...")

model = SentenceTransformer("all-MiniLM-L6-v2")


# -------------------------
# 4. Get user's question
# -------------------------

question = input("\nAsk a question about the document: ")


# -------------------------
# 5. Convert question to embedding
# -------------------------

question_embedding = model.encode(
    [question],
    convert_to_numpy=True
)

question_embedding = np.asarray(
    question_embedding,
    dtype="float32"
)


# -------------------------
# 6. Search FAISS
# -------------------------

k = min(3, len(chunks))

distances, indices = index.search(
    question_embedding,
    k
)


# -------------------------
# 7. Display retrieved chunks
# -------------------------

print("\n===== MOST RELEVANT DOCUMENT SECTIONS =====")

for rank, chunk_index in enumerate(indices[0]):

    if chunk_index == -1:
        continue

    print(f"\n----- RESULT {rank + 1} -----")

    print("Distance:", distances[0][rank])

    print("\n", chunks[chunk_index])