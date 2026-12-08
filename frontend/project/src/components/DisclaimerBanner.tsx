import { AlertTriangle } from 'lucide-react';

export default function DisclaimerBanner() {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 flex items-start gap-3">
      <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
      <p className="text-sm text-amber-800 leading-relaxed">
        <span className="font-semibold">Legal Disclaimer: </span>
        LexAgent provides AI-assisted legal information and document analysis. It is not a substitute
        for professional legal advice. For important legal decisions, consult a qualified legal
        professional.
      </p>
    </div>
  );
}
