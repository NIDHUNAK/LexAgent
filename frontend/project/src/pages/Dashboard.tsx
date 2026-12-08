import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FileText,
  TrendingUp,
  AlertTriangle,
  Calendar,
  Upload,
  Menu,
} from 'lucide-react';

import Sidebar from '@/components/Sidebar';
import StatCard from '@/components/StatCard';

interface DocumentRecord {
  id: string;
  name: string;
  type: string;
  date: string;
  riskLevel: 'High Risk' | 'Medium Risk' | 'Low Risk';
  status: 'Analyzed';
  analysis: any;
}

export default function Dashboard() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [documents, setDocuments] = useState<DocumentRecord[]>([]);

  // =====================================================
  // LOAD DOCUMENTS
  // =====================================================

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = () => {
    try {
      const savedDocuments = localStorage.getItem(
        'lexagent_documents'
      );

      if (savedDocuments) {
        const parsedDocuments = JSON.parse(savedDocuments);

        if (Array.isArray(parsedDocuments)) {
          setDocuments(parsedDocuments);
          return;
        }
      }

      // -------------------------------------------------
      // If document history does not exist yet,
      // use the latest analysis as the first document.
      // -------------------------------------------------

      const savedAnalysis = localStorage.getItem(
        'lexagent_analysis'
      );

      const savedFilename = localStorage.getItem(
        'lexagent_filename'
      );

      const savedDocumentType = localStorage.getItem(
        'lexagent_document_type'
      );

      if (savedAnalysis && savedFilename) {
        const analysis = JSON.parse(savedAnalysis);

        const firstDocument: DocumentRecord = {
          id: Date.now().toString(),
          name: savedFilename,
          type: savedDocumentType || 'Legal Document',
          date: new Date().toISOString(),
          riskLevel: getRiskLevel(analysis),
          status: 'Analyzed',
          analysis,
        };

        setDocuments([firstDocument]);
      } else {
        setDocuments([]);
      }
    } catch (error) {
      console.error(
        'Failed to load documents:',
        error
      );

      setDocuments([]);
    }
  };

  // =====================================================
  // DETERMINE RISK LEVEL
  // =====================================================

  const getRiskLevel = (
    analysis: any
  ): 'High Risk' | 'Medium Risk' | 'Low Risk' => {
    if (!analysis) {
      return 'Low Risk';
    }

    const score =
      analysis.overall_risk_score ??
      analysis.overallRiskScore ??
      analysis.risk_score ??
      analysis.riskScore;

    if (typeof score === 'number') {
      if (score >= 70) {
        return 'High Risk';
      }

      if (score >= 40) {
        return 'Medium Risk';
      }

      return 'Low Risk';
    }

    const risk =
      analysis.overall_risk ??
      analysis.overallRisk ??
      analysis.risk_level ??
      analysis.riskLevel;

    if (typeof risk === 'string') {
      const normalizedRisk = risk.toLowerCase();

      if (normalizedRisk.includes('high')) {
        return 'High Risk';
      }

      if (normalizedRisk.includes('medium')) {
        return 'Medium Risk';
      }

      return 'Low Risk';
    }

    return 'Low Risk';
  };

  // =====================================================
  // STATISTICS
  // =====================================================

  const documentsAnalyzed = documents.length;

  const highRiskDocuments = documents.filter(
    (document) =>
      document.riskLevel === 'High Risk'
  ).length;

  const mediumRiskDocuments = documents.filter(
    (document) =>
      document.riskLevel === 'Medium Risk'
  ).length;

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const documentsThisMonth = documents.filter(
    (document) => {
      const documentDate = new Date(
        document.date
      );

      return (
        documentDate.getMonth() === currentMonth &&
        documentDate.getFullYear() === currentYear
      );
    }
  ).length;

  // =====================================================
  // FORMAT DATE
  // =====================================================

  const formatDate = (date: string) => {
    try {
      return new Date(date).toLocaleDateString(
        'en-IN',
        {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }
      );
    } catch {
      return date;
    }
  };

  // =====================================================
  // USER NAME
  // =====================================================

  const userName =
    localStorage.getItem(
      'lexagent_user_name'
    ) || 'User';

  // =====================================================
  // RECENT DOCUMENTS
  // =====================================================

  const recentDocuments = documents.slice(0, 4);

  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* Sidebar */}
      <Sidebar
        open={sidebarOpen}
        onClose={() =>
          setSidebarOpen(false)
        }
      />

      <div className="flex-1 min-w-0 flex flex-col">

        {/* =================================================
            TOP BAR
        ================================================= */}

        <header className="bg-white border-b border-slate-200 px-5 py-4 flex items-center gap-4 sticky top-0 z-10">

          <button
            className="lg:hidden p-2 text-slate-500 hover:text-[#1e3a5f]"
            onClick={() =>
              setSidebarOpen(true)
            }
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex-1 min-w-0">

            <h1 className="text-base font-bold text-[#1e3a5f] truncate">
              Dashboard
            </h1>

          </div>

          <button
            onClick={() =>
              navigate('/upload')
            }
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#1e3a5f] text-white text-sm font-semibold rounded-lg hover:bg-[#162d4a] transition-colors shadow-sm"
          >
            <Upload className="w-4 h-4" />

            <span className="hidden sm:inline">
              Analyze Document
            </span>
          </button>

        </header>

        {/* =================================================
            MAIN
        ================================================= */}

        <main className="flex-1 px-5 py-6 max-w-6xl w-full mx-auto">

          {/* Welcome */}
          <div className="mb-6">

            <h2 className="text-2xl font-bold text-[#1e3a5f]">
              Welcome
              {userName !== 'User'
                ? `, ${userName}`
                : ' to LexAgent'}
            </h2>

            <p className="text-slate-500 mt-1 text-sm">
              Analyze and understand your legal
              documents with AI.
            </p>

          </div>

          {/* =================================================
              STATS
          ================================================= */}

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

            <StatCard
              label="Documents Analyzed"
              value={documentsAnalyzed}
              icon={
                <FileText className="w-5 h-5" />
              }
              trend="All time"
              color="blue"
            />

            <StatCard
              label="High Risk Clauses"
              value={highRiskDocuments}
              icon={
                <AlertTriangle className="w-5 h-5" />
              }
              trend="Needs attention"
              color="red"
            />

            <StatCard
              label="Medium Risk Clauses"
              value={mediumRiskDocuments}
              icon={
                <TrendingUp className="w-5 h-5" />
              }
              trend="Review recommended"
              color="yellow"
            />

            <StatCard
              label="Documents This Month"
              value={documentsThisMonth}
              icon={
                <Calendar className="w-5 h-5" />
              }
              trend={new Date().toLocaleDateString(
                'en-IN',
                {
                  month: 'long',
                  year: 'numeric',
                }
              )}
              color="green"
            />

          </div>

          {/* =================================================
              ANALYZE NEW DOCUMENT
          ================================================= */}

          <button
            onClick={() =>
              navigate('/upload')
            }
            className="w-full flex items-center justify-center gap-3 py-4 bg-gradient-to-r from-[#1e3a5f] to-[#2a4f7a] text-white font-semibold rounded-xl hover:from-[#162d4a] hover:to-[#1e3a5f] transition-all duration-200 shadow-md hover:shadow-lg mb-6 group"
          >

            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">

              <Upload className="w-4 h-4" />

            </div>

            Analyze New Document

          </button>

          {/* =================================================
              RECENT DOCUMENTS
          ================================================= */}

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm">

            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">

              <h3 className="font-bold text-[#1e3a5f]">
                Recent Documents
              </h3>

              <button
                onClick={() =>
                  navigate('/history')
                }
                className="text-sm text-[#1e3a5f] hover:underline font-medium"
              >
                View All
              </button>

            </div>

            {/* Documents */}
            {recentDocuments.length === 0 ? (

              <div className="px-5 py-12 text-center">

                <FileText className="w-10 h-10 text-slate-300 mx-auto mb-3" />

                <p className="text-slate-500 text-sm">
                  No documents analyzed yet.
                </p>

                <button
                  onClick={() =>
                    navigate('/upload')
                  }
                  className="mt-4 text-sm font-semibold text-[#1e3a5f] hover:underline"
                >
                  Analyze your first document
                </button>

              </div>

            ) : (

              <div className="overflow-x-auto">

                <table className="w-full">

                  <thead>

                    <tr className="border-b border-slate-100">

                      <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase">
                        Document Name
                      </th>

                      <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase">
                        Type
                      </th>

                      <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase">
                        Date
                      </th>

                      <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase">
                        Risk Level
                      </th>

                      <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase">
                        Status
                      </th>

                      <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase">
                        Action
                      </th>

                    </tr>

                  </thead>

                  <tbody>

                    {recentDocuments.map(
                      (document) => (

                        <tr
                          key={document.id}
                          className="border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors"
                        >

                          {/* Name */}
                          <td className="px-5 py-4">

                            <div className="flex items-center gap-3">

                              <div className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center">

                                <FileText className="w-4 h-4 text-slate-500" />

                              </div>

                              <span className="text-sm font-medium text-slate-700">
                                {document.name}
                              </span>

                            </div>

                          </td>

                          {/* Type */}
                          <td className="px-5 py-4">

                            <span className="text-sm text-slate-600">
                              {document.type}
                            </span>

                          </td>

                          {/* Date */}
                          <td className="px-5 py-4">

                            <span className="text-sm text-slate-600">
                              {formatDate(
                                document.date
                              )}
                            </span>

                          </td>

                          {/* Risk */}
                          <td className="px-5 py-4">

                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                                document.riskLevel ===
                                'High Risk'
                                  ? 'bg-red-100 text-red-700'
                                  : document.riskLevel ===
                                    'Medium Risk'
                                  ? 'bg-yellow-100 text-yellow-700'
                                  : 'bg-emerald-100 text-emerald-700'
                              }`}
                            >

                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  document.riskLevel ===
                                  'High Risk'
                                    ? 'bg-red-500'
                                    : document.riskLevel ===
                                      'Medium Risk'
                                    ? 'bg-yellow-500'
                                    : 'bg-emerald-500'
                                }`}
                              />

                              {document.riskLevel}

                            </span>

                          </td>

                          {/* Status */}
                          <td className="px-5 py-4">

                            <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
                              Analyzed
                            </span>

                          </td>

                          {/* Action */}
                          <td className="px-5 py-4">

                            <button
                              onClick={() => {
                                localStorage.setItem(
                                  'lexagent_analysis',
                                  JSON.stringify(
                                    document.analysis
                                  )
                                );

                                localStorage.setItem(
                                  'lexagent_filename',
                                  document.name
                                );

                                localStorage.setItem(
                                  'lexagent_document_type',
                                  document.type
                                );

                                navigate(
                                  '/results'
                                );
                              }}
                              className="text-xs font-semibold text-[#1e3a5f] bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors"
                            >
                              View Analysis
                            </button>

                          </td>

                        </tr>

                      )
                    )}

                  </tbody>

                </table>

              </div>

            )}

          </div>

        </main>

      </div>

    </div>
  );
}