import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

const messages = [
  'Reading your document...',
  'Identifying important clauses...',
  'Checking potential risks...',
  'Preparing your analysis...',
];

export default function LoadingAnalysis() {
  const [msgIndex, setMsgIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((i) => (i + 1) % messages.length);
    }, 700);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => Math.min(p + 2, 98));
    }, 50);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 bg-[#0f1f35]/95 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="text-center max-w-sm px-6">
        <div className="relative inline-flex items-center justify-center mb-6">
          <div className="w-20 h-20 rounded-full border-4 border-white/10 border-t-blue-400 animate-spin" />
          <Loader2 className="absolute w-8 h-8 text-blue-400 animate-pulse" />
        </div>

        <h2 className="text-xl font-semibold text-white mb-2">Analyzing Document</h2>
        <p className="text-blue-200 text-sm mb-6 h-5 transition-all duration-300">
          {messages[msgIndex]}
        </p>

        <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
          <div
            className="h-2 bg-blue-400 rounded-full transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-white/50 text-xs mt-2">{progress}%</p>
      </div>
    </div>
  );
}
