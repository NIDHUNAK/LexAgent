import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Eye } from 'lucide-react';

import RiskBadge from '@/components/RiskBadge';
import type { Document } from '@/data/mockData';

interface RecentDocumentsTableProps {
  documents?: Document[];
  limit?: number;
}

const statusStyle: Record<string, string> = {
  Analyzed: 'bg-emerald-100 text-emerald-700',
  Pending: 'bg-amber-100 text-amber-700',
  Processing: 'bg-blue-100 text-blue-700',
};

export default function RecentDocumentsTable({
  documents = [],
  limit,
}: RecentDocumentsTableProps) {
  const navigate = useNavigate();

  const [storedDocuments, setStoredDocuments] =
    useState<Document[]>(documents);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('lexagent_documents');

      if (saved) {
        const parsedDocuments = JSON.parse(saved);

        if (Array.isArray(parsedDocuments)) {
          setStoredDocuments(parsedDocuments);
        }
      }
    } catch (error) {
      console.error('Failed to load stored documents:', error);
      setStoredDocuments(documents);
    }
  }, [documents]);

  const rows = limit
    ? storedDocuments.slice(0, limit)
    : storedDocuments;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-100">
            <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider pb-3 pr-4">
              Document Name
            </th>

            <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider pb-3 pr-4">
              Type
            </th>

            <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider pb-3 pr-4">
              Date
            </th>

            <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider pb-3 pr-4">
              Risk Level
            </th>

            <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider pb-3 pr-4">
              Status
            </th>

            <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider pb-3">
              Action
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-50">
          {rows.map((doc) => (
            <tr
              key={doc.id}
              className="hover:bg-slate-50/60 transition-colors group"
            >
              {/* Document Name */}
              <td className="py-3.5 pr-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-4 h-4 text-slate-500" />
                  </div>

                  <span className="font-medium text-slate-800 truncate max-w-[180px]">
                    {doc.name}
                  </span>
                </div>
              </td>

              {/* Type */}
              <td className="py-3.5 pr-4 text-slate-600 whitespace-nowrap">
                {doc.type}
              </td>

              {/* Date */}
              <td className="py-3.5 pr-4 text-slate-500 whitespace-nowrap">
                {doc.uploadDate}
              </td>

              {/* Risk */}
              <td className="py-3.5 pr-4">
                <RiskBadge
                  level={doc.riskLevel}
                  size="sm"
                />
              </td>

              {/* Status */}
              <td className="py-3.5 pr-4">
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    statusStyle[doc.status] ||
                    'bg-slate-100 text-slate-600'
                  }`}
                >
                  {doc.status}
                </span>
              </td>

              {/* Action */}
              <td className="py-3.5">
                <button
                  onClick={() => navigate('/results')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1e3a5f] bg-blue-50 hover:bg-[#1e3a5f] hover:text-white rounded-lg transition-all duration-200"
                >
                  <Eye className="w-3.5 h-3.5" />
                  View Analysis
                </button>
              </td>
            </tr>
          ))}

          {/* Empty State */}
          {rows.length === 0 && (
            <tr>
              <td
                colSpan={6}
                className="text-center py-10 text-sm text-slate-400"
              >
                No documents analyzed yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}