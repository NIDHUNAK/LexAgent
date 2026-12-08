import { useState } from 'react';
import { Menu, User, Bell, Lock, Save, CheckCircle } from 'lucide-react';
import Sidebar from '@/components/Sidebar';

export default function Settings() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  // Get logged-in user's information
  const storedName = localStorage.getItem('lexagent_user_name') || '';
  const storedEmail = localStorage.getItem('lexagent_user_email') || '';

  const [profile, setProfile] = useState({
    name: storedName,
    email: storedEmail,
  });

  const [prefs, setPrefs] = useState({
    emailNotifications:
      localStorage.getItem('lexagent_email_notifications') !== 'false',

    analysisNotifications:
      localStorage.getItem('lexagent_analysis_notifications') !== 'false',
  });

  const [passwords, setPasswords] = useState({
    current: '',
    next: '',
    confirm: '',
  });

  const [pwError, setPwError] = useState('');

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setPwError('');

    // -----------------------------
    // Validate profile
    // -----------------------------

    if (!profile.name.trim()) {
      setPwError('Please enter your name.');
      return;
    }

    if (!profile.email.trim()) {
      setPwError('Please enter your email.');
      return;
    }

    // -----------------------------
    // Password change validation
    // -----------------------------

    if (
      passwords.current ||
      passwords.next ||
      passwords.confirm
    ) {
      const savedPassword =
        localStorage.getItem('lexagent_user_password');

      if (passwords.current !== savedPassword) {
        setPwError('Current password is incorrect.');
        return;
      }

      if (!passwords.next) {
        setPwError('Please enter a new password.');
        return;
      }

      if (passwords.next !== passwords.confirm) {
        setPwError('New passwords do not match.');
        return;
      }

      if (passwords.next.length < 6) {
        setPwError('New password must be at least 6 characters.');
        return;
      }

      // Save new password
      localStorage.setItem(
        'lexagent_user_password',
        passwords.next
      );
    }

    // -----------------------------
    // Save profile information
    // -----------------------------

    localStorage.setItem(
      'lexagent_user_name',
      profile.name.trim()
    );

    localStorage.setItem(
      'lexagent_user_email',
      profile.email.trim()
    );

    // -----------------------------
    // Save notification preferences
    // -----------------------------

    localStorage.setItem(
      'lexagent_email_notifications',
      String(prefs.emailNotifications)
    );

    localStorage.setItem(
      'lexagent_analysis_notifications',
      String(prefs.analysisNotifications)
    );

    // Clear password fields
    setPasswords({
      current: '',
      next: '',
      confirm: '',
    });

    // Show success message
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 3000);
  };

  // Get initials for profile avatar
  const initials = profile.name
    .trim()
    .split(' ')
    .filter(Boolean)
    .map((name) => name[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-slate-50 flex">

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
            Settings
          </h1>

        </header>

        {/* Main */}
        <main className="flex-1 px-5 py-6 max-w-2xl w-full mx-auto">

          {/* Page Heading */}
          <div className="mb-6">

            <h2 className="text-2xl font-bold text-[#1e3a5f]">
              Account Settings
            </h2>

            <p className="text-slate-500 mt-1 text-sm">
              Manage your profile, preferences, and security.
            </p>

          </div>

          {/* Success Message */}
          {saved && (
            <div className="mb-5 flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-emerald-700 text-sm font-medium">

              <CheckCircle className="w-4 h-4" />

              Changes saved successfully.

            </div>
          )}

          <form
            onSubmit={handleSave}
            className="space-y-5"
          >

            {/* ===================================== */}
            {/* PROFILE INFORMATION */}
            {/* ===================================== */}

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">

              <div className="flex items-center gap-3 mb-5">

                <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center">

                  <User className="w-5 h-5 text-[#1e3a5f]" />

                </div>

                <h3 className="font-bold text-slate-800">
                  Profile Information
                </h3>

              </div>

              {/* Avatar */}
              <div className="flex items-center gap-4 mb-5">

                <div className="w-16 h-16 bg-[#1e3a5f] rounded-full flex items-center justify-center text-white text-xl font-bold flex-shrink-0">

                  {initials || 'U'}

                </div>

                <div>

                  <p className="font-semibold text-slate-800">
                    {profile.name || 'User'}
                  </p>

                  <p className="text-sm text-slate-500">
                    {profile.email || 'No email'}
                  </p>

                </div>

              </div>

              {/* Name + Email */}
              <div className="grid sm:grid-cols-2 gap-4">

                <div>

                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Full Name
                  </label>

                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        name: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f] transition-colors"
                  />

                </div>

                <div>

                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Email Address
                  </label>

                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        email: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f] transition-colors"
                  />

                </div>

              </div>

            </div>

            {/* ===================================== */}
            {/* PREFERENCES */}
            {/* ===================================== */}

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">

              <div className="flex items-center gap-3 mb-5">

                <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center">

                  <Bell className="w-5 h-5 text-[#1e3a5f]" />

                </div>

                <h3 className="font-bold text-slate-800">
                  Preferences
                </h3>

              </div>

              <div className="space-y-4">

                {/* Email Notifications */}
                <div className="flex items-start justify-between gap-4">

                  <div>

                    <p className="text-sm font-medium text-slate-800">
                      Email Notifications
                    </p>

                    <p className="text-xs text-slate-500 mt-0.5">
                      Receive email updates about your account and documents.
                    </p>

                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setPrefs({
                        ...prefs,
                        emailNotifications:
                          !prefs.emailNotifications,
                      })
                    }
                    className={`relative flex-shrink-0 w-11 h-6 rounded-full transition-colors ${
                      prefs.emailNotifications
                        ? 'bg-[#1e3a5f]'
                        : 'bg-slate-200'
                    }`}
                  >

                    <span
                      className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                        prefs.emailNotifications
                          ? 'translate-x-6'
                          : 'translate-x-1'
                      }`}
                    />

                  </button>

                </div>

                {/* Analysis Notifications */}
                <div className="flex items-start justify-between gap-4">

                  <div>

                    <p className="text-sm font-medium text-slate-800">
                      Analysis Notifications
                    </p>

                    <p className="text-xs text-slate-500 mt-0.5">
                      Get notified when your document analysis is complete.
                    </p>

                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setPrefs({
                        ...prefs,
                        analysisNotifications:
                          !prefs.analysisNotifications,
                      })
                    }
                    className={`relative flex-shrink-0 w-11 h-6 rounded-full transition-colors ${
                      prefs.analysisNotifications
                        ? 'bg-[#1e3a5f]'
                        : 'bg-slate-200'
                    }`}
                  >

                    <span
                      className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                        prefs.analysisNotifications
                          ? 'translate-x-6'
                          : 'translate-x-1'
                      }`}
                    />

                  </button>

                </div>

              </div>

            </div>

            {/* ===================================== */}
            {/* SECURITY */}
            {/* ===================================== */}

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">

              <div className="flex items-center gap-3 mb-5">

                <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center">

                  <Lock className="w-5 h-5 text-[#1e3a5f]" />

                </div>

                <h3 className="font-bold text-slate-800">
                  Change Password
                </h3>

              </div>

              <div className="space-y-4">

                {/* Current Password */}
                <div>

                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Current Password
                  </label>

                  <input
                    type="password"
                    value={passwords.current}
                    onChange={(e) => {
                      setPasswords({
                        ...passwords,
                        current: e.target.value,
                      });

                      setPwError('');
                    }}
                    placeholder="Enter current password"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f] transition-colors"
                  />

                </div>

                {/* New Password */}
                <div>

                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    New Password
                  </label>

                  <input
                    type="password"
                    value={passwords.next}
                    onChange={(e) => {
                      setPasswords({
                        ...passwords,
                        next: e.target.value,
                      });

                      setPwError('');
                    }}
                    placeholder="Enter new password"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f] transition-colors"
                  />

                </div>

                {/* Confirm Password */}
                <div>

                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Confirm New Password
                  </label>

                  <input
                    type="password"
                    value={passwords.confirm}
                    onChange={(e) => {
                      setPasswords({
                        ...passwords,
                        confirm: e.target.value,
                      });

                      setPwError('');
                    }}
                    placeholder="Confirm new password"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f] transition-colors"
                  />

                </div>

                {/* Password Error */}
                {pwError && (
                  <p className="text-sm text-red-600 font-medium">
                    {pwError}
                  </p>
                )}

              </div>

            </div>

            {/* ===================================== */}
            {/* SAVE BUTTON */}
            {/* ===================================== */}

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#1e3a5f] text-white font-semibold rounded-xl hover:bg-[#162d4a] transition-all duration-200 shadow-md hover:shadow-lg"
            >

              <Save className="w-4 h-4" />

              Save Changes

            </button>

          </form>

        </main>

      </div>

    </div>
  );
}