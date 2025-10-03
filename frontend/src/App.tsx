import { useState } from 'react'
import { Link } from 'react-router-dom'
import './index.css'

function App() {
  const [darkMode, setDarkMode] = useState(false)

  return (
    <div className={darkMode ? 'dark' : ''}>
      <main className="min-h-screen bg-gradient-to-br from-[#e2edf7] to-[#d0e2ea] dark:from-slate-950 dark:to-slate-800 flex flex-col items-center justify-center px-4 transition-colors duration-500">

        {/* TOPBAR */}
        <header className="w-full py-5 flex justify-center items-center relative">
          <img
            src="/logo.png"
            alt="CSIR-IITR Logo"
            className="h-28 w-28 object-contain"
          />
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="absolute right-6 top-6 text-sm bg-sky-100 dark:bg-sky-900 text-sky-700 dark:text-sky-300 px-3 py-1 rounded-full hover:scale-105 transition"
            title="Toggle Theme"
          >
            {darkMode ? '🌞' : '🌙'}
          </button>
        </header>

        {/* MAIN CARD */}
        <div className="w-full max-w-6xl h-[80vh] flex rounded-3xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md mt-2">
          
          {/* LEFT PANEL */}
          <div className="w-full lg:w-1/2 flex items-center justify-center bg-gradient-to-bl from-sky-50 via-white to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-700 relative">
            <div className="absolute h-96 w-96 bg-sky-300/30 dark:bg-sky-500/10 rounded-full blur-3xl -top-24 -right-24 z-0" />
            <div className="z-10 text-center max-w-sm px-8">
              <h1 className="text-2xl font-semibold text-sky-700 dark:text-sky-300">
                CSIR-IITR, CRK Campus
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 mb-4">
                AnnBrahamma Canteen Portal
              </p>
              <ul className="text-sm text-slate-700 dark:text-slate-300 list-disc list-inside space-y-1 text-left">
                <li>🍽️ Reserve your meals</li>
                <li>🧾 View receipts and summaries</li>
                <li>📊 Admin & user dashboards</li>
                <li>🔐 Secure, role-based login</li>
              </ul>
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center items-center text-center px-8">
            <div className="w-full max-w-sm">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
                Welcome Back
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-6">
                Sign in to manage your meals or account
              </p>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Employee ID"
                  className="w-full px-4 py-2 rounded-md bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white"
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full px-4 py-2 rounded-md bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white"
                />
                <div className="flex justify-between text-sm text-slate-600 dark:text-slate-300">
                  <label>
                    <input type="checkbox" className="mr-1" /> Remember me
                  </label>
                  <a href="#" className="hover:text-sky-600">Forgot password?</a>
                </div>
                <button
                  type="submit"
                  className="w-full bg-sky-600 hover:bg-sky-700 text-white font-medium py-2 rounded-md transition"
                >
                  Sign In
                </button>
                <p className="text-sm text-slate-700 dark:text-slate-300 mt-3">
                  New here?{' '}
                  <Link to="/register" className="font-medium text-sky-700 dark:text-sky-300 underline hover:text-green-500">
                    Create an account
                  </Link>
                </p>
              </form>
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}

export default App
