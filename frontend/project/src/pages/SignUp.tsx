import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Scale,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';

export default function SignUp() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
  });

  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Clear previous error
    setError('');

    // Check name
    if (!form.name.trim()) {
      setError('Please enter your name.');
      return;
    }

    // Check email
    if (!form.email.trim()) {
      setError('Please enter your email.');
      return;
    }

    // Check password
    if (!form.password) {
      setError('Please enter your password.');
      return;
    }

    // Check confirm password
    if (!form.confirm) {
      setError('Please confirm your password.');
      return;
    }

    // Check password matching
    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }

    // Save user information
    localStorage.setItem(
      'lexagent_user_name',
      form.name.trim()
    );

    localStorage.setItem(
      'lexagent_user_email',
      form.email.trim()
    );

    localStorage.setItem(
      'lexagent_user_password',
      form.password
    );

    // Mark user as logged in
    localStorage.setItem(
      'lexagent_logged_in',
      'true'
    );

    // Go to dashboard ONLY after successful signup
    navigate('/dashboard');
  };

  const perks = [
    'Analyze unlimited documents',
    'AI-powered risk detection',
    'Clause-by-clause explanations',
    'Secure document storage',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f1f35] via-[#1e3a5f] to-[#0f2d4f] flex items-center justify-center p-4">

      <div className="w-full max-w-4xl grid lg:grid-cols-2 gap-8 items-center">

        {/* ================= LEFT SIDE ================= */}
        <div className="hidden lg:block text-white">

          <Link
            to="/"
            className="inline-flex items-center gap-2 mb-8"
          >
            <div className="w-9 h-9 bg-white/15 rounded-xl flex items-center justify-center border border-white/20">
              <Scale className="w-5 h-5 text-white" />
            </div>

            <span className="text-xl font-bold">
              LexAgent
            </span>
          </Link>

          <h2 className="text-3xl font-bold mb-4 leading-tight">
            Start understanding your legal documents today
          </h2>

          <p className="text-white/60 mb-8 leading-relaxed">
            Join thousands of freelancers, startups, and small
            businesses who use LexAgent to navigate legal
            documents with confidence.
          </p>

          <ul className="space-y-3">
            {perks.map((perk) => (
              <li
                key={perk}
                className="flex items-center gap-3"
              >
                <div className="w-6 h-6 bg-emerald-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                </div>

                <span className="text-white/80 text-sm">
                  {perk}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div>

          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">

            <Link
              to="/"
              className="inline-flex flex-col items-center gap-2"
            >
              <div className="w-12 h-12 bg-white/15 rounded-2xl flex items-center justify-center border border-white/20">
                <Scale className="w-6 h-6 text-white" />
              </div>

              <span className="text-2xl font-bold text-white">
                LexAgent
              </span>
            </Link>

          </div>

          {/* Signup Card */}
          <div className="bg-white rounded-2xl shadow-2xl p-8">

            <h2 className="text-xl font-bold text-[#1e3a5f] mb-6">
              Create Account
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >

              {/* ================= NAME ================= */}
              <div>

                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Full Name
                </label>

                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => {
                    setForm({
                      ...form,
                      name: e.target.value,
                    });

                    setError('');
                  }}
                  placeholder="John Doe"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f] transition-colors"
                />

              </div>

              {/* ================= EMAIL ================= */}
              <div>

                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Email Address
                </label>

                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => {
                    setForm({
                      ...form,
                      email: e.target.value,
                    });

                    setError('');
                  }}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f] transition-colors"
                />

              </div>

              {/* ================= PASSWORD ================= */}
              <div>

                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Password
                </label>

                <div className="relative">

                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={form.password}
                    onChange={(e) => {
                      setForm({
                        ...form,
                        password: e.target.value,
                      });

                      setError('');
                    }}
                    placeholder="Create a strong password"
                    className="w-full px-4 py-2.5 pr-10 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f] transition-colors"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>

                </div>

              </div>

              {/* ================= CONFIRM PASSWORD ================= */}
              <div>

                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Confirm Password
                </label>

                <div className="relative">

                  <input
                    type={showConfirm ? 'text' : 'password'}
                    required
                    value={form.confirm}
                    onChange={(e) => {
                      setForm({
                        ...form,
                        confirm: e.target.value,
                      });

                      setError('');
                    }}
                    placeholder="Repeat your password"
                    className="w-full px-4 py-2.5 pr-10 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f] transition-colors"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirm(!showConfirm)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showConfirm ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>

                </div>

              </div>

              {/* ================= ERROR ================= */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                  <p className="text-sm text-red-600 font-medium">
                    {error}
                  </p>
                </div>
              )}

              {/* ================= CREATE ACCOUNT ================= */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 bg-[#1e3a5f] text-white font-semibold rounded-xl hover:bg-[#162d4a] transition-all duration-200 shadow-md hover:shadow-lg group mt-2"
              >
                Create Account

                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

            </form>

            {/* ================= LOGIN LINK ================= */}
            <p className="text-center text-sm text-slate-600 mt-6">

              Already have an account?{' '}

              <Link
                to="/login"
                className="text-[#1e3a5f] font-semibold hover:underline"
              >
                Login
              </Link>

            </p>

          </div>

        </div>

      </div>

    </div>
  );
}