from pypdf import PdfReader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from sentence_transformers import SentenceTransformer
import faiss
import numpy as np
import pickle
import os

# -------------------------
# 1. Extract PDF text
# -------------------------

pdf_path = "documents/sample.pdf"

reader = PdfReader(pdf_path)

text = ""

for page in reader.pages:
    page_text = page.extract_text()

    if page_text:
        text += page_text + "\n"

print("Text extracted successfully.")


# -------------------------
# 2. Split text into chunks
# -------------------------

text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=200
)

chunks = text_splitter.split_text(text)

print("Total chunks:", len(chunks))


# -------------------------
# 3. Load embedding model
# -------------------------

print("Loading embedding model...")

model = SentenceTransformer("all-MiniLM-L6-v2")


# -------------------------
# 4. Convert chunks to embeddings
# -------------------------

print("Creating embeddings...")

embeddings = model.encode(
    chunks,
    convert_to_numpy=True,
    show_progress_bar=True
)

embeddings = np.asarray(embeddings, dtype="float32")

print("Embedding shape:", embeddings.shape)


# -------------------------
# 5. Create FAISS index
# -------------------------

dimension = embeddings.shape[1]

index = faiss.IndexFlatL2(dimension)

index.add(embeddings)

print("Vectors stored in FAISS:", index.ntotal)


# -------------------------
# 6. Save vector database
# -------------------------

os.makedirs("vectorstore", exist_ok=True)

faiss.write_index(index, "vectorstore/legal_docs.index")

with open("vectorstore/chunks.pkl", "wb") as f:
    pickle.dump(chunks, f)

print("\nVector store created successfully!")