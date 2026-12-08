import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Search, Filter } from 'lucide-react';

import Sidebar from '@/components/Sidebar';
import RecentDocumentsTable from '@/components/RecentDocumentsTable';
import { mockDocuments } from '@/data/mockData';

export default function DocumentHistory() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState('All');

  // Filter documents
  const filteredDocuments = mockDocuments.filter((doc) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      doc.name.toLowerCase().includes(searchText) ||
      doc.type.toLowerCase().includes(searchText);

    const matchesRisk =
      riskFilter === 'All' ||
      doc.riskLevel.toLowerCase() === riskFilter.toLowerCase();

    return matchesSearch && matchesRisk;
  });

  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* Sidebar */}
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">

        {/* Top Bar */}
        <header className="bg-white border-b border-slate-200 px-5 py-4 flex items-center gap-4 sticky top-0 z-10">

          <button
            className="lg:hidden p-2 text-slate-500 hover:text-[#1e3a5f]"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex-1">
            <h1 className="text-base font-bold text-[#1e3a5f]">
              Document History
            </h1>
          </div>

          <button
            onClick={() => navigate('/upload')}
            className="px-4 py-2 bg-[#1e3a5f] text-white text-sm font-semibold rounded-lg hover:bg-[#162d4a] transition-colors"
          >
            Analyze Document
          </button>

        </header>

        {/* Main Content */}
        <main className="flex-1 px-5 py-8 max-w-6xl w-full mx-auto">

          {/* Page Heading */}
          <div className="mb-6">

            <h2 className="text-2xl font-bold text-[#1e3a5f]">
              Document History
            </h2>

            <p className="text-slate-500 mt-1 text-sm">
              View and manage all your previously analyzed legal documents.
            </p>

          </div>

          {/* Search + Filter */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 mb-5">

            <div className="flex flex-col sm:flex-row gap-3">

              {/* Search */}
              <div className="relative flex-1">

                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search documents..."
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f]"
                />

              </div>

              {/* Risk Filter */}
              <div className="relative">

                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />

                <select
                  value={riskFilter}
                  onChange={(e) => setRiskFilter(e.target.value)}
                  className="appearance-none pl-10 pr-10 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f] cursor-pointer"
                >
                  <option value="All">All Risk Levels</option>
                  <option value="High Risk">High Risk</option>
                  <option value="Medium Risk">Medium Risk</option>
                  <option value="Low Risk">Low Risk</option>
                </select>

              </div>

            </div>

          </div>

          {/* Documents Table */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm">

            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">

              <div>
                <h3 className="font-bold text-[#1e3a5f]">
                  Analyzed Documents
                </h3>

                <p className="text-xs text-slate-400 mt-1">
                  {filteredDocuments.length} document
                  {filteredDocuments.length !== 1 ? 's' : ''} found
                </p>
              </div>

              <button
                onClick={() => navigate('/upload')}
                className="text-sm text-[#1e3a5f] font-semibold hover:underline"
              >
                + Analyze New
              </button>

            </div>

            <div className="px-5 py-4">

              {filteredDocuments.length > 0 ? (
                <RecentDocumentsTable
                  documents={filteredDocuments}
                  limit={filteredDocuments.length}
                />
              ) : (
                <div className="text-center py-12">

                  <div className="w-12 h-12 mx-auto bg-slate-100 rounded-full flex items-center justify-center mb-3">
                    <Search className="w-5 h-5 text-slate-400" />
                  </div>

                  <h4 className="font-semibold text-slate-700">
                    No documents found
                  </h4>

                  <p className="text-sm text-slate-400 mt-1">
                    Try changing your search or risk filter.
                  </p>

                </div>
              )}

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}