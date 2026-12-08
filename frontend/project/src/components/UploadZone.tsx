import { useCallback, useState } from 'react';
import { Upload, FileText, X, AlertCircle } from 'lucide-react';

interface UploadedFile {
  file: File;
  name: string;
  size: string;
}

interface UploadZoneProps {
  onFileSelect: (file: File | null) => void;
}

const formatSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const ACCEPTED = ['.pdf', '.doc', '.docx'];
const MAX_SIZE = 10 * 1024 * 1024;

export default function UploadZone({ onFileSelect }: UploadZoneProps) {
  const [dragging, setDragging] = useState(false);
  const [uploaded, setUploaded] = useState<UploadedFile | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback(
    (file: File) => {
      const ext = '.' + file.name.split('.').pop()?.toLowerCase();
      if (!ACCEPTED.includes(ext)) {
        setError('Unsupported file type. Please upload a PDF, DOC, or DOCX file.');
        return;
      }
      if (file.size > MAX_SIZE) {
        setError('File exceeds the 10 MB size limit.');
        return;
      }
      setError(null);
      setUploaded({ file, name: file.name, size: formatSize(file.size) });
      onFileSelect(file);
    },
    [onFileSelect]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const removeFile = () => {
    setUploaded(null);
    onFileSelect(null);
  };

  if (uploaded) {
    return (
      <div className="border-2 border-emerald-300 bg-emerald-50 rounded-xl p-6 flex items-center gap-4">
        <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
          <FileText className="w-6 h-6 text-emerald-600" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-slate-800 truncate">{uploaded.name}</p>
          <p className="text-sm text-slate-500">{uploaded.size}</p>
        </div>
        <button
          onClick={removeFile}
          className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-red-50 hover:border-red-200 transition-colors"
        >
          <X className="w-4 h-4 text-slate-500 hover:text-red-500" />
        </button>
      </div>
    );
  }

  return (
    <div>
      <label
        className={`block border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all duration-200 ${
          dragging
            ? 'border-[#1e3a5f] bg-blue-50'
            : 'border-slate-300 bg-slate-50 hover:border-[#1e3a5f] hover:bg-blue-50/50'
        }`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
      >
        <input
          type="file"
          accept=".pdf,.doc,.docx"
          className="hidden"
          onChange={onInputChange}
        />
        <div className="flex flex-col items-center gap-3">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors ${dragging ? 'bg-[#1e3a5f]/15' : 'bg-slate-200'}`}>
            <Upload className={`w-7 h-7 ${dragging ? 'text-[#1e3a5f]' : 'text-slate-500'}`} />
          </div>
          <div>
            <p className="text-base font-semibold text-slate-700">
              Drag and drop your document here
            </p>
            <p className="text-sm text-slate-500 mt-1">or click to browse your files</p>
          </div>
          <div className="flex items-center gap-2 mt-1">
            {['PDF', 'DOC', 'DOCX'].map((fmt) => (
              <span key={fmt} className="px-2 py-0.5 bg-white border border-slate-200 rounded text-xs text-slate-600 font-medium">
                {fmt}
              </span>
            ))}
            <span className="text-xs text-slate-400">· Max 10 MB</span>
          </div>
        </div>
      </label>
      {error && (
        <div className="mt-2 flex items-center gap-2 text-red-600 text-sm">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          {error}
        </div>
      )}
    </div>
  );
}
