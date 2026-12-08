import { useNavigate } from 'react-router-dom';
import {
  Brain,
  MessageSquare,
  ShieldAlert,
  FileText,
  Key,
  Clock,
  ArrowRight,
  CheckCircle,
  Upload,
  Eye,
  Lightbulb,
  Scale,
  ChevronRight,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const features = [
  {
    icon: Brain,
    title: 'AI Document Analysis',
    desc: 'Our AI engine reads and understands complex legal documents, extracting meaning from dense legal language.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: MessageSquare,
    title: 'Clause Explanation',
    desc: 'Every clause is translated into plain English so you understand exactly what you are agreeing to.',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    icon: ShieldAlert,
    title: 'Risk Detection',
    desc: 'Automatically identifies high, medium, and low risk clauses that could expose you to legal liability.',
    color: 'bg-red-50 text-red-600',
  },
  {
    icon: FileText,
    title: 'Smart Summary',
    desc: 'Receive a concise AI-generated summary that captures the key points of any document in seconds.',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: Key,
    title: 'Key Information Extraction',
    desc: 'Instantly surfaces parties, dates, payment terms, jurisdiction, and other critical document metadata.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: Clock,
    title: 'Document History',
    desc: 'All your analyzed documents are stored securely so you can review past analyses at any time.',
    color: 'bg-teal-50 text-teal-600',
  },
];

const steps = [
  {
    step: '01',
    icon: Upload,
    title: 'Upload Document',
    desc: 'Drag and drop or browse to upload your PDF, DOC, or DOCX legal document.',
  },
  {
    step: '02',
    icon: Brain,
    title: 'AI Analyzes Content',
    desc: 'Our AI engine reads every clause and identifies key information, risks, and obligations.',
  },
  {
    step: '03',
    icon: ShieldAlert,
    title: 'Review Risks & Clauses',
    desc: 'Get a detailed breakdown of high, medium, and low risk sections with clear explanations.',
  },
  {
    step: '04',
    icon: Lightbulb,
    title: 'Understand Your Document',
    desc: 'Walk away with full clarity — ask follow-up questions and make informed decisions.',
  },
];

const trustedBy = [
  'Freelancers',
  'Startups',
  'Small Businesses',
  'Entrepreneurs',
  'Law Students',
  'Solopreneurs',
];

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section
        id="home"
        className="pt-24 pb-20 bg-gradient-to-br from-[#0f1f35] via-[#1e3a5f] to-[#0f2d4f] relative overflow-hidden"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-400/10 rounded-full blur-2xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-white/2 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                <span className="text-white/80 text-xs font-medium">AI-Powered Legal Analysis</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Understand Legal Documents{' '}
                <span className="text-blue-300">with AI</span>
              </h1>
              <p className="mt-6 text-lg text-white/70 leading-relaxed max-w-lg">
                Upload contracts and legal documents and let LexAgent explain complex clauses,
                identify potential risks, and provide clear AI-powered insights.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => navigate('/signup')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-[#1e3a5f] font-semibold rounded-xl hover:bg-blue-50 transition-all duration-200 shadow-lg hover:shadow-xl group"
                >
                  Analyze a Document
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
                <button
                  onClick={() => {
                    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-200"
                >
                  Explore Features
                </button>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
                {['No credit card required', 'Free to try', 'Secure & private'].map((item) => (
                  <div key={item} className="flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-white/70 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual: Document being analyzed */}
            <div className="hidden lg:block">
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 shadow-2xl">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                    <span className="ml-2 text-white/50 text-xs">Freelance_Agreement.pdf — Analyzing…</span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-white/10 rounded-lg">
                      <Scale className="w-5 h-5 text-blue-300" />
                      <div className="flex-1">
                        <div className="h-2 bg-white/30 rounded-full w-3/4 mb-1.5" />
                        <div className="h-1.5 bg-white/20 rounded-full w-1/2" />
                      </div>
                      <span className="text-emerald-400 text-xs font-semibold">✓ Low Risk</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-red-500/20 border border-red-400/30 rounded-lg">
                      <ShieldAlert className="w-5 h-5 text-red-300" />
                      <div className="flex-1">
                        <div className="h-2 bg-white/30 rounded-full w-2/3 mb-1.5" />
                        <div className="h-1.5 bg-white/20 rounded-full w-3/4" />
                      </div>
                      <span className="text-red-300 text-xs font-semibold">High Risk</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-amber-500/15 border border-amber-400/30 rounded-lg">
                      <FileText className="w-5 h-5 text-amber-300" />
                      <div className="flex-1">
                        <div className="h-2 bg-white/30 rounded-full w-4/5 mb-1.5" />
                        <div className="h-1.5 bg-white/20 rounded-full w-2/5" />
                      </div>
                      <span className="text-amber-300 text-xs font-semibold">Medium Risk</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white/10 rounded-lg">
                      <Eye className="w-5 h-5 text-blue-300" />
                      <div className="flex-1">
                        <div className="h-2 bg-white/30 rounded-full w-1/2 mb-1.5" />
                        <div className="h-1.5 bg-white/20 rounded-full w-2/3" />
                      </div>
                      <span className="text-emerald-400 text-xs font-semibold">✓ Low Risk</span>
                    </div>
                  </div>
                  <div className="mt-4 p-3 bg-white/10 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white/70 text-xs font-medium">Overall Risk Score</span>
                      <span className="text-red-300 font-bold text-sm">72 / 100</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <div className="h-2 bg-gradient-to-r from-amber-400 to-red-500 rounded-full w-[72%]" />
                    </div>
                  </div>
                </div>
                <div className="absolute -top-3 -right-3 bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                  Analysis Complete
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="py-6 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-slate-400 text-sm mr-2">Trusted by:</span>
            {trustedBy.map((item) => (
              <span
                key={item}
                className="px-3 py-1 bg-white border border-slate-200 rounded-full text-slate-600 text-xs font-medium shadow-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1e3a5f]">
              Everything You Need to Understand Legal Documents
            </h2>
            <p className="mt-4 text-slate-600 max-w-xl mx-auto">
              LexAgent combines advanced AI with legal expertise to make document analysis accessible
              to everyone.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc, color }) => (
              <div
                key={title}
                className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color} mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-[#1e3a5f] mb-2">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1e3a5f]">How It Works</h2>
            <p className="mt-4 text-slate-600 max-w-xl mx-auto">
              Get from document upload to full legal clarity in under a minute.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            <div className="hidden lg:block absolute top-10 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-[#1e3a5f]/20 via-[#1e3a5f]/40 to-[#1e3a5f]/20" />
            {steps.map(({ step, icon: Icon, title, desc }, index) => (
              <div
                key={step}
                className="relative bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-[#1e3a5f] rounded-xl flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-3xl font-black text-slate-100">{step}</span>
                </div>
                <h3 className="text-base font-bold text-[#1e3a5f] mb-2">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center mt-4">
                    <ChevronRight className="w-5 h-5 text-slate-300 rotate-90" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#1e3a5f] to-[#0f2d4f] rounded-3xl p-10 lg:p-14 text-center">
            <Scale className="w-10 h-10 text-blue-300 mx-auto mb-4" />
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Legal Clarity for Everyone
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto leading-relaxed text-lg">
              LexAgent was built to level the playing field. Whether you are a freelancer reviewing
              your first contract, a startup evaluating a partnership agreement, or a student
              understanding a rental lease — you deserve to understand what you sign.
            </p>
            <button
              onClick={() => navigate('/signup')}
              className="mt-8 inline-flex items-center gap-2 px-8 py-3.5 bg-white text-[#1e3a5f] font-semibold rounded-xl hover:bg-blue-50 transition-all duration-200 shadow-lg group"
            >
              Start Analyzing for Free
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
