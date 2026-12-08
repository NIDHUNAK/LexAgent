import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Menu,
  ArrowLeft,
  FileText,
  AlertTriangle,
  CheckCircle,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';

import Sidebar from '@/components/Sidebar';
import RiskBadge from '@/components/RiskBadge';
import AIChatBox from '@/components/AIChatBox';
type RiskLevel = 'High' | 'Medium' | 'Low';

const API_URL = 'http://127.0.0.1:8000';

interface AnalysisData {
  overall_risk?: string;
  risk_level?: string;
  overallRisk?: string;

  summary?: string;

  high_risk_clauses?: any[];
  medium_risk_clauses?: any[];
  low_risk_clauses?: any[];

  highRiskClauses?: any[];
  mediumRiskClauses?: any[];
  lowRiskClauses?: any[];

  key_clauses?: any[];
  clauses?: any[];

  recommendations?: string[];
  key_points?: string[];
}

interface Clause {
  title?: string;
  clause?: string;
  text?: string;
  description?: string;
  risk?: string;
  risk_level?: string;
  level?: string;
  recommendation?: string;
  explanation?: string;
}

export default function AnalysisResults() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [analysis, setAnalysis] = useState<AnalysisData | null>(null);
  const [filename, setFilename] = useState('');
  const [documentType, setDocumentType] = useState('');

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedAnalysis = localStorage.getItem('lexagent_analysis');
      const storedFilename = localStorage.getItem('lexagent_filename');
      const storedDocumentType = localStorage.getItem(
        'lexagent_document_type'
      );

      if (storedAnalysis) {
        const parsedAnalysis = JSON.parse(storedAnalysis);

        console.log('Stored Analysis:', parsedAnalysis);

        setAnalysis(parsedAnalysis);
      }

      if (storedFilename) {
        setFilename(storedFilename);
      }

      if (storedDocumentType) {
        setDocumentType(storedDocumentType);
      }
    } catch (error) {
      console.error('Failed to load analysis:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // =====================================================
  // GET OVERALL RISK
  // =====================================================

  const getOverallRisk = (): string => {
    if (!analysis) return 'Low Risk';

    return (
      analysis.overall_risk ||
      analysis.risk_level ||
      analysis.overallRisk ||
      'Low Risk'
    );
  };

  const overallRisk = getOverallRisk();

  // =====================================================
  // NORMALIZE CLAUSES
  // =====================================================

  const getClauses = (): Clause[] => {
    if (!analysis) return [];

    const high =
      analysis.high_risk_clauses ||
      analysis.highRiskClauses ||
      [];

    const medium =
      analysis.medium_risk_clauses ||
      analysis.mediumRiskClauses ||
      [];

    const low =
      analysis.low_risk_clauses ||
      analysis.lowRiskClauses ||
      [];

    const all =
      analysis.clauses ||
      analysis.key_clauses ||
      [];

    if (high.length || medium.length || low.length) {
      return [
        ...high.map((item) => ({
          ...item,
          risk: item.risk || item.risk_level || 'High Risk',
        })),

        ...medium.map((item) => ({
          ...item,
          risk: item.risk || item.risk_level || 'Medium Risk',
        })),

        ...low.map((item) => ({
          ...item,
          risk: item.risk || item.risk_level || 'Low Risk',
        })),
      ];
    }

    return all;
  };

  const clauses = getClauses();

  // =====================================================
  // COUNT RISKS
  // =====================================================

  const highRiskCount = clauses.filter(
    (clause) =>
      (clause.risk || clause.risk_level || clause.level || '')
        .toLowerCase()
        .includes('high')
  ).length;

  const mediumRiskCount = clauses.filter(
    (clause) =>
      (clause.risk || clause.risk_level || clause.level || '')
        .toLowerCase()
        .includes('medium')
  ).length;

  const lowRiskCount = clauses.filter(
    (clause) =>
      (clause.risk || clause.risk_level || clause.level || '')
        .toLowerCase()
        .includes('low')
  ).length;

  // =====================================================
  // RISK STYLE
  // =====================================================

  const getRiskStyle = (risk: string) => {
    const value = risk.toLowerCase();

    if (value.includes('high')) {
      return {
        box: 'bg-red-50 border-red-200',
        icon: 'bg-red-100 text-red-600',
        text: 'text-red-700',
      };
    }

    if (value.includes('medium')) {
      return {
        box: 'bg-amber-50 border-amber-200',
        icon: 'bg-amber-100 text-amber-600',
        text: 'text-amber-700',
      };
    }

    return {
      box: 'bg-emerald-50 border-emerald-200',
      icon: 'bg-emerald-100 text-emerald-600',
      text: 'text-emerald-700',
    };
  };

  // =====================================================
  // CLAUSE TEXT
  // =====================================================

  const getClauseTitle = (clause: Clause, index: number) => {
    return (
      clause.title ||
      clause.clause ||
      `Clause ${index + 1}`
    );
  };

  const getClauseDescription = (clause: Clause) => {
    return (
      clause.description ||
      clause.text ||
      clause.explanation ||
      'No additional explanation provided.'
    );
  };

  const getClauseRecommendation = (clause: Clause) => {
    return clause.recommendation || '';
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">

          <div className="w-12 h-12 border-4 border-slate-200 border-t-[#1e3a5f] rounded-full animate-spin mx-auto" />

          <p className="mt-4 text-sm text-slate-500">
            Loading analysis...
          </p>

        </div>
      </div>
    );
  }

  // =====================================================
  // NO ANALYSIS
  // =====================================================

  if (!analysis) {
    return (
      <div className="min-h-screen bg-slate-50 flex">

        <Sidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <div className="flex-1 flex flex-col">

          <header className="bg-white border-b border-slate-200 px-5 py-4 flex items-center gap-4">

            <button
              className="lg:hidden p-2 text-slate-500"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>

            <h1 className="text-base font-bold text-[#1e3a5f]">
              Analysis Results
            </h1>

          </header>

          <main className="flex-1 flex items-center justify-center px-5">

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 text-center max-w-md">

              <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
                <FileText className="w-6 h-6 text-slate-400" />
              </div>

              <h2 className="text-xl font-bold text-[#1e3a5f] mt-4">
                No Analysis Found
              </h2>

              <p className="text-sm text-slate-500 mt-2">
                Upload a legal document to start a new AI analysis.
              </p>

              <button
                onClick={() => navigate('/upload')}
                className="mt-5 px-5 py-2.5 bg-[#1e3a5f] text-white rounded-xl font-semibold text-sm hover:bg-[#162d4a]"
              >
                Analyze Document
              </button>

            </div>

          </main>

        </div>
      </div>
    );
  }

  // =====================================================
  // MAIN PAGE
  // =====================================================

  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* Sidebar */}

      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">

        {/* =================================================
            HEADER
        ================================================= */}

        <header className="bg-white border-b border-slate-200 px-5 py-4 flex items-center gap-4 sticky top-0 z-10">

          <button
            className="lg:hidden p-2 text-slate-500 hover:text-[#1e3a5f]"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex-1 min-w-0">

            <h1 className="text-base font-bold text-[#1e3a5f]">
              Analysis Results
            </h1>

          </div>

          <button
            onClick={() => navigate('/upload')}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#1e3a5f] text-white text-sm font-semibold rounded-lg hover:bg-[#162d4a]"
          >
            <RefreshCw className="w-4 h-4" />

            <span className="hidden sm:inline">
              Analyze Another
            </span>
          </button>

        </header>

        {/* =================================================
            MAIN
        ================================================= */}

        <main className="flex-1 px-5 py-8 max-w-6xl w-full mx-auto">

          {/* Back */}

          <button
            onClick={() => navigate('/dashboard')}
            className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-[#1e3a5f] mb-5"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>

          {/* =================================================
              DOCUMENT HEADER
          ================================================= */}

          <div className="mb-6">

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

              <div>

                <h2 className="text-2xl font-bold text-[#1e3a5f]">
                  {filename || 'Legal Document'}
                </h2>

                <div className="flex flex-wrap gap-2 mt-2">

                  {documentType && (
                    <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">
                      {documentType}
                    </span>
                  )}

                  <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">
                    AI Analysis
                  </span>

                </div>

              </div>

              <RiskBadge
  level={
    overallRisk
      .replace(' Risk', '') as 'High' | 'Medium' | 'Low'
  }
  size="md"
/>

            </div>

          </div>

          {/* =================================================
              SUMMARY
          ================================================= */}

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-5">

            <div className="flex items-center gap-3 mb-4">

              <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-[#1e3a5f]" />
              </div>

              <h3 className="font-bold text-[#1e3a5f]">
                Document Summary
              </h3>

            </div>

            <p className="text-sm text-slate-600 leading-7">
              {analysis.summary ||
                'The AI analysis has been completed. Review the identified clauses and recommendations below.'}
            </p>

          </div>

          {/* =================================================
              RISK OVERVIEW
          ================================================= */}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">

            {/* High */}

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">

              <div className="flex items-center gap-3">

                <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                </div>

                <div>

                  <p className="text-xs text-slate-500 font-medium">
                    High Risk
                  </p>

                  <p className="text-2xl font-bold text-[#1e3a5f]">
                    {highRiskCount}
                  </p>

                </div>

              </div>

            </div>

            {/* Medium */}

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">

              <div className="flex items-center gap-3">

                <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-amber-500" />
                </div>

                <div>

                  <p className="text-xs text-slate-500 font-medium">
                    Medium Risk
                  </p>

                  <p className="text-2xl font-bold text-[#1e3a5f]">
                    {mediumRiskCount}
                  </p>

                </div>

              </div>

            </div>

            {/* Low */}

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">

              <div className="flex items-center gap-3">

                <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                </div>

                <div>

                  <p className="text-xs text-slate-500 font-medium">
                    Low Risk
                  </p>

                  <p className="text-2xl font-bold text-[#1e3a5f]">
                    {lowRiskCount}
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* =================================================
              CLAUSES
          ================================================= */}

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm">

            <div className="px-6 py-5 border-b border-slate-100">

              <h3 className="font-bold text-[#1e3a5f]">
                Identified Clauses
              </h3>

              <p className="text-xs text-slate-400 mt-1">
                Clauses identified by the AI analysis
              </p>

            </div>

            <div className="p-6">

              {clauses.length === 0 ? (

                <div className="text-center py-10">

                  <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto" />

                  <h4 className="font-semibold text-slate-700 mt-3">
                    No specific risk clauses identified
                  </h4>

                  <p className="text-sm text-slate-400 mt-1">
                    Review the document summary for more information.
                  </p>

                </div>

              ) : (

                <div className="space-y-4">

                  {clauses.map((clause, index) => {

                    const risk =
                      clause.risk ||
                      clause.risk_level ||
                      clause.level ||
                      'Low Risk';

                    const style = getRiskStyle(risk);

                    return (

                      <div
                        key={index}
                        className={`border rounded-xl p-5 ${style.box}`}
                      >

                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">

                          <div className="flex items-start gap-3">

                            <div
                              className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${style.icon}`}
                            >

                              {risk.toLowerCase().includes('high') ? (
                                <AlertTriangle className="w-5 h-5" />
                              ) : risk.toLowerCase().includes('medium') ? (
                                <AlertCircle className="w-5 h-5" />
                              ) : (
                                <CheckCircle className="w-5 h-5" />
                              )}

                            </div>

                            <div>

                              <h4 className="font-semibold text-slate-800">
                                {getClauseTitle(clause, index)}
                              </h4>

                              <p className="text-sm text-slate-600 mt-2 leading-6">
                                {getClauseDescription(clause)}
                              </p>

                            </div>

                          </div>

                          <span
                            className={`self-start px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${style.text} bg-white/70`}
                          >
                            {risk}
                          </span>

                        </div>

                        {getClauseRecommendation(clause) && (

                          <div className="mt-4 pt-4 border-t border-current/10">

                            <p className="text-xs font-semibold text-slate-700 mb-1">
                              Recommendation
                            </p>

                            <p className="text-sm text-slate-600 leading-6">
                              {getClauseRecommendation(clause)}
                            </p>

                          </div>

                        )}

                      </div>

                    );
                  })}

                </div>

              )}

            </div>

          </div>

          {/* =================================================
              RECOMMENDATIONS
          ================================================= */}

          {(analysis.recommendations?.length ||
            analysis.key_points?.length) ? (

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mt-5">

              <div className="flex items-center gap-3 mb-4">

                <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center">

                  <CheckCircle className="w-5 h-5 text-[#1e3a5f]" />

                </div>

                <h3 className="font-bold text-[#1e3a5f]">
                  Recommendations
                </h3>

              </div>

              <div className="space-y-3">

                {(analysis.recommendations ||
                  analysis.key_points ||
                  []).map((item, index) => (

                  <div
                    key={index}
                    className="flex items-start gap-3"
                  >

                    <div className="w-5 h-5 bg-blue-50 text-[#1e3a5f] rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      {index + 1}
                    </div>

                    <p className="text-sm text-slate-600 leading-6">
                      {item}
                    </p>

                  </div>

                ))}

              </div>

            </div>

          ) : null}
                    {/* =================================================
              AI CHATBOT
          ================================================= */}

          <div className="mt-5">
            <AIChatBox />
          </div>

          {/* =================================================
              DISCLAIMER
          ================================================= */}

          <div className="mt-5 bg-amber-50 border border-amber-200 rounded-xl p-4">

            <div className="flex items-start gap-3">

              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />

              <div>

                <p className="text-sm font-semibold text-amber-800">
                  Important Notice
                </p>

                <p className="text-xs text-amber-700 mt-1 leading-5">
                  This AI-generated analysis is provided for informational
                  purposes only and should not be considered legal advice.
                  Consult a qualified legal professional for advice regarding
                  your specific situation.
                </p>

              </div>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}