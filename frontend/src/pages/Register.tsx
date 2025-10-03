import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import '../index.css'

function Register() {
  const [darkMode, setDarkMode] = useState(false)
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    employeeId: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match")
      return
    }

    setLoading(true)

    try {
      const response = await axios.post('http://localhost:5000/api/register', {
        name: formData.name,
        employeeId: formData.employeeId,
        email: formData.email,
        password: formData.password,
      })

      alert(response.data?.message || 'Registration successful!')
      setFormData({ name: '', employeeId: '', email: '', password: '', confirmPassword: '' })
      navigate('/')
    } catch (error: any) {
      const message = error.response?.data?.message || 'Registration failed'
      alert(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={darkMode ? 'dark' : ''}>
      <main className="min-h-screen bg-gradient-to-br from-[#e2edf7] to-[#d0e2ea] dark:from-slate-950 dark:to-slate-800 flex flex-col items-center justify-center px-4 transition-colors duration-500">

        {/* TOP BAR */}
        <header className="w-full py-5 flex justify-center items-center relative">
          <img src="/logo.png" alt="CSIR-IITR Logo" className="h-28 w-28 object-contain" />
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="absolute right-6 top-6 text-sm bg-sky-100 dark:bg-sky-900 text-sky-700 dark:text-sky-300 px-3 py-1 rounded-full hover:scale-105 transition"
          >
            {darkMode ? '🌞' : '🌙'}
          </button>
        </header>

        {/* FORM CARD */}
        <div className="w-full max-w-xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-2xl shadow-xl border border-slate-300 dark:border-slate-700 p-10 mt-2">
          <h2 className="text-2xl font-bold text-center text-slate-800 dark:text-white mb-4">
            Create Your Account
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="px-4 py-2 rounded-md bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white w-full"
              />
              <input
                type="text"
                name="employeeId"
                placeholder="Employee ID"
                value={formData.employeeId}
                onChange={handleChange}
                required
                className="px-4 py-2 rounded-md bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white w-full"
              />
            </div>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-md bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white"
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-md bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white"
            />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-md bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-sky-600 hover:bg-sky-700 text-white font-medium py-2 rounded-md transition disabled:opacity-50"
            >
              {loading ? 'Registering...' : 'Register'}
            </button>

            <p className="text-sm text-center text-slate-700 dark:text-slate-300 mt-3">
              Already have an account?{' '}
              <Link to="/" className="font-medium text-sky-700 dark:text-sky-300 underline hover:text-green-500">
                Login here
              </Link>
            </p>
          </form>
        </div>
      </main>
    </div>
  )
}

export default Register
