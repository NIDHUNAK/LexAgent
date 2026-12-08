from pypdf import PdfReader
from langchain_text_splitters import RecursiveCharacterTextSplitter

# 1. Read the PDF
pdf_path = "documents/sample.pdf"

reader = PdfReader(pdf_path)

text = ""

for page in reader.pages:
    page_text = page.extract_text()

    if page_text:
        text += page_text + "\n"

print("Total characters extracted:", len(text))


# 2. Create the text splitter
text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=200
)


# 3. Split the document into chunks
chunks = text_splitter.split_text(text)


# 4. Display chunk information
print("Total chunks created:", len(chunks))


# 5. Display first few chunks
for i, chunk in enumerate(chunks[:3]):
    print(f"\n----- CHUNK {i + 1} -----\n")
    print(chunk)