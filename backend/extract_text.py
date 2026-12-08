from pypdf import PdfReader

# Path of the legal document
pdf_path = "documents/sample.pdf"

# Read PDF
reader = PdfReader(pdf_path)

text = ""

# Extract text from every page
for page in reader.pages:
    page_text = page.extract_text()

    if page_text:
        text += page_text + "\n"

# Display results
print("Number of pages:", len(reader.pages))

print("\n----- EXTRACTED TEXT -----\n")

print(text[:3000])