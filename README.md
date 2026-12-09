# LexAgent – Legal Support System

LexAgent is an AI-powered legal support system designed to help users understand legal documents through document analysis and an interactive AI chatbot.

## Features

- **User Authentication:** Login and signup functionality.
- **PDF Upload:** Upload legal documents in PDF format.
- **Document Analysis:** Analyze uploaded documents and generate summaries.
- **Risk Assessment:** Identify potential risks and display a risk score.
- **Clause Identification:** Highlight important clauses and missing information.
- **AI Legal Assistant:** Ask questions about uploaded documents and receive context-based answers.
- **Document Disclaimer:** Reminds users that AI-generated information is not a substitute for professional legal advice.

## Technology Stack

### Frontend
- React
- TypeScript
- Tailwind CSS
- Vite

### Backend
- Python
- FastAPI
- PyPDF
- LangChain
- Sentence Transformers
- FAISS
- Google Gemini API

## System Workflow

1. User uploads a legal PDF.
2. Backend extracts text from the document.
3. Extracted text is divided into smaller chunks.
4. Sentence Transformer generates embeddings.
5. FAISS stores and retrieves relevant document chunks.
6. Gemini processes the retrieved context and generates responses.
7. Results are displayed in the frontend.

## Project Structure

```text
LexAgent/
├── backend/
│   ├── documents/
│   ├── main.py
│   ├── chunk_text.py
│   ├── extract_text.py
│   ├── create_vectorstore.py
│   ├── retrieve.py
│   ├── rag.py
│   └── .gitignore
│
├── frontend/
│   ├── project/
│   │   ├── src/
│   │   ├── package.json
│   │   └── vite.config.ts
│   └── .gitignore
│
└── README.md
```

## Disclaimer

LexAgent is intended for informational and educational purposes only. It does not provide professional legal advice and should not replace consultation with a qualified legal professional.


GitHub: [NIDHUNAK](https://github.com/NIDHUNAK)