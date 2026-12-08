import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, ChevronDown } from 'lucide-react';

import Sidebar from '@/components/Sidebar';
import UploadZone from '@/components/UploadZone';
import LoadingAnalysis from '@/components/LoadingAnalysis';

const API_URL = 'http://127.0.0.1:8000';

const documentTypes = [
  'Contract',
  'NDA',
  'Rental Agreement',
  'Employment Agreement',
  'Freelance Agreement',
  'Service Agreement',
  'Other',
];

export default function UploadDocument() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [docType, setDocType] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!file) {
      setError('Please upload a PDF first.');
      return;
    }

    setError('');
    setAnalyzing(true);

    try {
      // =====================================================
      // STEP 1: UPLOAD PDF TO FASTAPI
      // =====================================================

      const formData = new FormData();

      formData.append('file', file);

      const uploadResponse = await fetch(`${API_URL}/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!uploadResponse.ok) {
        const errorData = await uploadResponse.json().catch(() => null);

        throw new Error(
          errorData?.detail || 'Failed to upload document.'
        );
      }

      const uploadData = await uploadResponse.json();

      console.log('Upload successful:', uploadData);

      // =====================================================
      // STEP 2: ASK BACKEND TO ANALYZE DOCUMENT
      // =====================================================

      const analyzeResponse = await fetch(`${API_URL}/analyze`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
      });

      if (!analyzeResponse.ok) {
        const errorData = await analyzeResponse.json().catch(() => null);

        throw new Error(
          errorData?.detail || 'Failed to analyze document.'
        );
      }

      const analysisData = await analyzeResponse.json();

      console.log('AI Analysis:', analysisData);

      // =====================================================
// STEP 3: STORE REAL AI RESULT
// =====================================================

// Keep the latest analysis for the Results page
localStorage.setItem(
  'lexagent_analysis',
  JSON.stringify(analysisData)
);

localStorage.setItem(
  'lexagent_filename',
  file.name
);

localStorage.setItem(
  'lexagent_document_type',
  docType
);

// =====================================================
// STEP 3B: SAVE DOCUMENT TO HISTORY
// =====================================================

const existingDocuments = JSON.parse(
  localStorage.getItem('lexagent_documents') || '[]'
);

const newDocument = {
  id: Date.now().toString(),
  filename: file.name,
  documentType: docType || 'Other',
  analysis: analysisData,
  analyzedAt: new Date().toISOString(),
};

existingDocuments.unshift(newDocument);

localStorage.setItem(
  'lexagent_documents',
  JSON.stringify(existingDocuments)
);

      // =====================================================
      // STEP 4: GO TO RESULTS PAGE
      // =====================================================

      navigate('/results');

    } catch (err) {
      console.error('LexAgent error:', err);

      const message =
        err instanceof Error
          ? err.message
          : 'Something went wrong while analyzing the document.';

      setError(message);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* Loading screen */}
      {analyzing && <LoadingAnalysis />}

      {/* Sidebar */}
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">

        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-5 py-4 flex items-center gap-4 sticky top-0 z-10">

          <button
            className="lg:hidden p-2 text-slate-500 hover:text-[#1e3a5f]"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>

          <h1 className="text-base font-bold text-[#1e3a5f]">
            Analyze Document
          </h1>

        </header>

        {/* Main */}
        <main className="flex-1 px-5 py-8 max-w-3xl w-full mx-auto">

          <div className="mb-6">

            <h2 className="text-2xl font-bold text-[#1e3a5f]">
              Upload a Legal Document
            </h2>

            <p className="text-slate-500 mt-1 text-sm">
              Upload your document and our AI will analyze it for
              risks, clauses, and key information.
            </p>

          </div>

          {/* Upload card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-6">

            {/* Upload Zone */}
            <div>

              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Document File
              </label>

              <UploadZone
                onFileSelect={(selectedFile) => {
                  setFile(selectedFile);
                  setError('');
                }}
              />

            </div>

            {/* Divider */}
            <div className="border-t border-slate-100" />

            {/* Document Type */}
            <div>

              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Document Type{' '}
                <span className="text-slate-400 font-normal">
                  (optional)
                </span>
              </label>

              <div className="relative">

                <select
                  value={docType}
                  onChange={(e) => setDocType(e.target.value)}
                  className="w-full appearance-none px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f] transition-colors cursor-pointer"
                >

                  <option value="">
                    Select document type...
                  </option>

                  {documentTypes.map((type) => (
                    <option
                      key={type}
                      value={type}
                    >
                      {type}
                    </option>
                  ))}

                </select>

                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />

              </div>

              <p className="text-xs text-slate-400 mt-1.5">
                Specifying the document type helps improve AI
                analysis accuracy.
              </p>

            </div>

            {/* Error message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 text-sm">
                {error}
              </div>
            )}

            {/* Analyze button */}
            <button
              onClick={handleAnalyze}
              disabled={!file || analyzing}
              className="w-full py-3.5 bg-[#1e3a5f] text-white font-semibold rounded-xl hover:bg-[#162d4a] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-md hover:shadow-lg text-sm"
            >
              {analyzing
                ? 'Analyzing Document...'
                : 'Analyze Document'}
            </button>

            {!file && !error && (
              <p className="text-center text-xs text-slate-400">
                Please upload a document to enable analysis.
              </p>
            )}

          </div>

          {/* Info cards */}
          <div className="mt-5 grid sm:grid-cols-3 gap-4">

            {[
              {
                label: 'Supported Formats',
                value: 'PDF',
              },
              {
                label: 'Maximum File Size',
                value: '10 MB',
              },
              {
                label: 'Analysis',
                value: 'AI Powered',
              },
            ].map(({ label, value }) => (

              <div
                key={label}
                className="bg-white rounded-xl border border-slate-100 p-4 text-center shadow-sm"
              >

                <p className="text-xs text-slate-500 font-medium">
                  {label}
                </p>

                <p className="text-sm font-bold text-[#1e3a5f] mt-1">
                  {value}
                </p>

              </div>

            ))}

          </div>

        </main>

      </div>

    </div>
  );
}