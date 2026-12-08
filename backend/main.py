import os
import json
import time

from dotenv import load_dotenv

load_dotenv()

from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pypdf import PdfReader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from sentence_transformers import SentenceTransformer
from google import genai

import faiss
import pickle
import numpy as np


# =========================================================
# FASTAPI APPLICATION
# =========================================================

app = FastAPI(
    title="LexAgent API",
    description="Backend API for LexAgent legal document assistant",
    version="1.0"
)


# =========================================================
# CORS
# =========================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================================================
# LOAD RAG SYSTEM
# =========================================================

print("Loading LexAgent RAG...")

# Load existing FAISS vector store
index = faiss.read_index(
    "vectorstore/legal_docs.index"
)

# Load existing chunks
with open(
    "vectorstore/chunks.pkl",
    "rb"
) as f:

    chunks = pickle.load(f)


# Load embedding model
embedding_model = SentenceTransformer(
    "all-MiniLM-L6-v2"
)


# =========================================================
# GEMINI CLIENT
# =========================================================

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)


# =========================================================
# GEMINI MODEL FALLBACK FUNCTION
# =========================================================

def generate_gemini_response(
    prompt,
    preferred_model,
    purpose
):

    """
    Generate a Gemini response with:

    1. Preferred model
    2. Model fallback
    3. Retry with exponential backoff

    This helps reduce temporary 503 errors.
    """

    # Preferred model is tried first.
    #
    # Then fallback models are tried if the
    # preferred model is temporarily unavailable.

    model_list = [
        preferred_model,
        "gemini-3.5-flash-lite",
        "gemini-3.1-flash-lite",
        "gemini-3.5-flash"
    ]

    # Remove duplicates while preserving order

    unique_models = []

    for model_name in model_list:

        if model_name not in unique_models:

            unique_models.append(
                model_name
            )


    last_error = None


    # =====================================================
    # TRY EACH MODEL
    # =====================================================

    for model_name in unique_models:

        print(
            f"Trying Gemini model: {model_name}"
        )


        # =================================================
        # RETRY CURRENT MODEL
        # =================================================

        for attempt in range(2):

            try:

                print(
                    f"Gemini {purpose} attempt "
                    f"{attempt + 1}/2 "
                    f"using {model_name}"
                )


                response = client.models.generate_content(
                    model=model_name,
                    contents=prompt
                )


                # Make sure we actually received a response

                if response is None:

                    raise Exception(
                        "Gemini returned an empty response."
                    )


                print(
                    f"Gemini {purpose} response received "
                    f"using {model_name}."
                )


                return response


            except Exception as e:

                last_error = e


                print(
                    f"Gemini {purpose} attempt "
                    f"{attempt + 1} failed "
                    f"using {model_name}: {str(e)}"
                )


                # Retry after waiting

                if attempt < 1:

                    wait_time = 5 * (2 ** attempt)


                    print(
                        f"Waiting {wait_time} seconds "
                        "before retry..."
                    )


                    time.sleep(
                        wait_time
                    )


        # Current model failed twice

        print(
            f"Model {model_name} unavailable. "
            "Trying next model..."
        )


    # =====================================================
    # ALL MODELS FAILED
    # =====================================================

    raise HTTPException(
        status_code=503,
        detail=(
            "Gemini is temporarily unavailable. "
            "All configured Gemini models failed. "
            f"Last error: {str(last_error)}"
        )
    )


# =========================================================
# REQUEST MODEL
# =========================================================

class QuestionRequest(BaseModel):

    question: str


# =========================================================
# HOME
# =========================================================

@app.get("/")
def home():

    return {
        "message": "LexAgent backend is running"
    }


# =========================================================
# HEALTH CHECK
# =========================================================

@app.get("/health")
def health():

    return {
        "status": "ok"
    }


# =========================================================
# UPLOAD PDF
# =========================================================

@app.post("/upload")
async def upload_document(
    file: UploadFile = File(...)
):

    global index
    global chunks


    # =====================================================
    # VALIDATE FILENAME
    # =====================================================

    if not file.filename:

        raise HTTPException(
            status_code=400,
            detail="Invalid filename."
        )


    # =====================================================
    # VALIDATE FILE TYPE
    # =====================================================

    if not file.filename.lower().endswith(".pdf"):

        raise HTTPException(
            status_code=400,
            detail="Only PDF files are supported."
        )


    # =====================================================
    # CREATE UPLOADS FOLDER
    # =====================================================

    os.makedirs(
        "uploads",
        exist_ok=True
    )


    file_path = os.path.join(
        "uploads",
        file.filename
    )


    # =====================================================
    # READ UPLOADED FILE
    # =====================================================

    contents = await file.read()


    if not contents:

        raise HTTPException(
            status_code=400,
            detail="Uploaded file is empty."
        )


    # =====================================================
    # SAVE PDF
    # =====================================================

    with open(
        file_path,
        "wb"
    ) as f:

        f.write(contents)


    # =====================================================
    # EXTRACT TEXT FROM PDF
    # =====================================================

    try:

        reader = PdfReader(
            file_path
        )

    except Exception as e:

        raise HTTPException(
            status_code=400,
            detail=f"Unable to read PDF: {str(e)}"
        )


    text = ""


    for page in reader.pages:

        page_text = page.extract_text()


        if page_text:

            text += (
                page_text
                + "\n"
            )


    if not text.strip():

        raise HTTPException(
            status_code=400,
            detail="No readable text found in PDF."
        )


    # =====================================================
    # CHUNK DOCUMENT
    # =====================================================

    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000,
        chunk_overlap=200
    )


    new_chunks = text_splitter.split_text(
        text
    )


    if not new_chunks:

        raise HTTPException(
            status_code=400,
            detail="Unable to create document chunks."
        )


    # =====================================================
    # CREATE EMBEDDINGS
    # =====================================================

    embeddings = embedding_model.encode(
        new_chunks,
        convert_to_numpy=True
    )


    embeddings = np.asarray(
        embeddings,
        dtype="float32"
    )


    # =====================================================
    # CREATE NEW FAISS INDEX
    # =====================================================

    dimension = embeddings.shape[1]


    new_index = faiss.IndexFlatL2(
        dimension
    )


    new_index.add(
        embeddings
    )


    # =====================================================
    # REPLACE CURRENT ACTIVE DOCUMENT
    # =====================================================

    index = new_index
    chunks = new_chunks


    print(
        f"Uploaded document: {file.filename}"
    )


    print(
        f"Pages: {len(reader.pages)}"
    )


    print(
        f"Chunks created: {len(new_chunks)}"
    )


    # =====================================================
    # RETURN UPLOAD RESULT
    # =====================================================

    return {

        "message":
            "Document uploaded successfully",

        "filename":
            file.filename,

        "pages":
            len(reader.pages),

        "chunks_created":
            len(new_chunks)
    }


# =========================================================
# ANALYZE DOCUMENT
# =========================================================

@app.post("/analyze")
def analyze_document():

    # =====================================================
    # CHECK DOCUMENT
    # =====================================================

    if not chunks:

        raise HTTPException(
            status_code=400,
            detail="Please upload a document first."
        )


    # =====================================================
    # COMBINE DOCUMENT CHUNKS
    # =====================================================

    document_text = "\n\n".join(
        chunks
    )


    # =====================================================
    # ANALYSIS PROMPT
    # =====================================================

    prompt = f"""
You are LexAgent, an AI legal document analysis assistant.

Analyze the legal document provided below.

Return ONLY valid JSON.
Do not use markdown.
Do not include ```json.
Do not include any text before or after the JSON.

Use exactly this JSON structure:

{{
    "documentType": "string",
    "summary": "string",
    "overallRiskScore": 0,
    "overallRiskLevel": "Low",
    "keyInformation": {{
        "parties": "string",
        "effectiveDate": "string",
        "payment": "string",
        "duration": "string",
        "jurisdiction": "string"
    }},
    "clauses": [
        {{
            "title": "string",
            "originalClause": "string",
            "explanation": "string",
            "riskLevel": "Low",
            "recommendation": "string"
        }}
    ]
}}

IMPORTANT RULES:

1. overallRiskScore must be an integer from 0 to 100.

2. Higher scores mean greater potential legal risk.

3. overallRiskLevel must be exactly one of:
Low
Medium
High

4. Every clause riskLevel must be exactly one of:
Low
Medium
High

5. Identify important legal clauses when present, including:
payment
late fees
termination
liability
confidentiality
security deposits
penalties
renewal
dispute resolution
intellectual property
obligations
indemnification

6. Do not invent information.

7. If information is missing, return:
"Not specified"

8. Explain complicated clauses using simple language.

9. Recommendations should explain what the user may want to review carefully.

10. This is AI-assisted legal information and not professional legal advice.

LEGAL DOCUMENT:

{document_text}
"""


    # =====================================================
    # GENERATE GEMINI ANALYSIS
    # =====================================================

    response = generate_gemini_response(
        prompt=prompt,
        preferred_model="gemini-3.5-flash-lite",
        purpose="analysis"
    )


    # =====================================================
    # PARSE GEMINI RESPONSE
    # =====================================================

    try:

        analysis_text = response.text.strip()


        # Remove markdown code fences
        # if Gemini accidentally adds them.

        if analysis_text.startswith(
            "```json"
        ):

            analysis_text = analysis_text[
                7:
            ]


        elif analysis_text.startswith(
            "```"
        ):

            analysis_text = analysis_text[
                3:
            ]


        if analysis_text.endswith(
            "```"
        ):

            analysis_text = analysis_text[
                :-3
            ]


        analysis_text = analysis_text.strip()


        analysis = json.loads(
            analysis_text
        )


    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=(
                "Failed to parse Gemini analysis: "
                f"{str(e)}"
            )
        )


    # =====================================================
    # VALIDATE RISK SCORE
    # =====================================================

    try:

        risk_score = int(
            analysis.get(
                "overallRiskScore",
                0
            )
        )


        risk_score = max(
            0,
            min(
                100,
                risk_score
            )
        )


        analysis[
            "overallRiskScore"
        ] = risk_score


    except (
        ValueError,
        TypeError
    ):

        analysis[
            "overallRiskScore"
        ] = 0


    # =====================================================
    # ENSURE REQUIRED FIELDS EXIST
    # =====================================================

    analysis.setdefault(
        "documentType",
        "Not specified"
    )


    analysis.setdefault(
        "summary",
        "Not specified"
    )


    analysis.setdefault(
        "overallRiskLevel",
        "Low"
    )


    analysis.setdefault(
        "keyInformation",
        {}
    )


    # =====================================================
    # KEY INFORMATION
    # =====================================================

    key_information = analysis[
        "keyInformation"
    ]


    if not isinstance(
        key_information,
        dict
    ):

        key_information = {}

        analysis[
            "keyInformation"
        ] = key_information


    key_information.setdefault(
        "parties",
        "Not specified"
    )


    key_information.setdefault(
        "effectiveDate",
        "Not specified"
    )


    key_information.setdefault(
        "payment",
        "Not specified"
    )


    key_information.setdefault(
        "duration",
        "Not specified"
    )


    key_information.setdefault(
        "jurisdiction",
        "Not specified"
    )


    # =====================================================
    # CLAUSES
    # =====================================================

    analysis.setdefault(
        "clauses",
        []
    )


    if not isinstance(
        analysis["clauses"],
        list
    ):

        analysis["clauses"] = []


    # =====================================================
    # RETURN ANALYSIS
    # =====================================================

    return {

        **analysis,

        "disclaimer":
            "LexAgent provides AI-assisted legal "
            "information and document analysis. "
            "It is not legal advice."
    }


# =========================================================
# ASK LEXAGENT - RAG
# =========================================================

@app.post("/ask")
def ask_lexagent(
    request: QuestionRequest
):

    # =====================================================
    # VALIDATE QUESTION
    # =====================================================

    question = request.question.strip()


    if not question:

        raise HTTPException(
            status_code=400,
            detail="Question cannot be empty."
        )


    # =====================================================
    # CHECK DOCUMENT
    # =====================================================

    if not chunks:

        raise HTTPException(
            status_code=400,
            detail="Please upload a document first."
        )


    # =====================================================
    # QUESTION EMBEDDING
    # =====================================================

    try:

        question_embedding = embedding_model.encode(
            [question],
            convert_to_numpy=True
        )


        question_embedding = np.asarray(
            question_embedding,
            dtype="float32"
        )


    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=f"Embedding error: {str(e)}"
        )


    # =====================================================
    # RETRIEVE RELEVANT CHUNKS
    # =====================================================

    try:

        # Retrieve up to 6 chunks so that
        # important information is less likely
        # to be missed.

        k = min(
            6,
            len(chunks)
        )


        distances, indices = index.search(
            question_embedding,
            k
        )


        retrieved_chunks = [
            chunks[i]
            for i in indices[0]
            if i != -1
            and i < len(chunks)
        ]


    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=f"Retrieval error: {str(e)}"
        )


    # =====================================================
    # CREATE CONTEXT
    # =====================================================

    context = "\n\n---\n\n".join(
        retrieved_chunks
    )


    # =====================================================
    # RAG PROMPT
    # =====================================================

    prompt = f"""
You are LexAgent, an AI legal document assistant.

Answer the user's question using ONLY the document
context provided below.

Do not use outside knowledge.

Do not invent information.

If the answer cannot be found in the document, say exactly:

"This information is not specified in the document."

Explain legal language clearly and simply.

Keep the answer concise and directly related to the question.

LexAgent provides AI-assisted legal information and
document analysis. It is not a lawyer and the response
is not professional legal advice.


DOCUMENT CONTEXT:

{context}


USER QUESTION:

{question}


ANSWER:
"""


    # =====================================================
    # GENERATE GEMINI RESPONSE
    # =====================================================

    response = generate_gemini_response(
        prompt=prompt,
        preferred_model="gemini-3.5-flash",
        purpose="question"
    )


    # =====================================================
    # GET ANSWER
    # =====================================================

    try:

        answer = response.text


    except Exception:

        answer = ""


    # =====================================================
    # EMPTY ANSWER FALLBACK
    # =====================================================

    if not answer:

        answer = (
            "This information is not specified "
            "in the document."
        )


    # =====================================================
    # RETURN RESPONSE
    # =====================================================

    return {

        "question":
            question,

        "answer":
            answer,

        "disclaimer":
            "LexAgent provides AI-assisted legal "
            "information and document analysis. "
            "It is not legal advice."
    }


# =========================================================
# LIST AVAILABLE GEMINI MODELS
# =========================================================

@app.get("/models")
def list_models():

    models = []


    try:

        for model in client.models.list():

            models.append({
                "name": model.name
            })


    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=f"Unable to list models: {str(e)}"
        )


    return {
        "models": models
    }