import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  
  function handleSubmit(e) {
    e.preventDefault()
    const result = login(username, password)
    if (!result.ok) {
      setError(result.error)
      return
    }
    navigate(result.user.role === 'admin' ? '/admin' : '/dashboard')
  }
  return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-zinc-950 to-zinc-900 px-4 py-4">
    <div className="w-full max-w-sm">
      {/* Logo */}
      <div className="text-center mb-6">
        <div className="w-12 h-12 mx-auto rounded-xl bg-white text-black flex items-center justify-center text-2xl font-bold shadow-lg">
          ZRK
        </div>

        <h1 className="text-3xl font-bold text-white mt-3 tracking-wide">
          Workfloor
        </h1>

        <p className="text-zinc-400 text-xs mt-1 tracking-widest uppercase">
          lOG In To Continue
        </p>
      </div>

      {/* Login Card */}
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-xl p-5 shadow-2xl"
      >
        {/* Username */}
        <div className="mb-4">
          <label className="block text-xs text-zinc-300 mb-2">
            Username
          </label>

          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoFocus
            placeholder="Enter username"
            className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition-all duration-300 focus:border-white focus:ring-2 focus:ring-white/20"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block text-xs text-zinc-300 mb-2">
            Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition-all duration-300 focus:border-white focus:ring-2 focus:ring-white/20"
          />
        </div>

        {/* Error */}
        {error && (
          <div className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 p-2 text-red-400 text-xs">
            {error}
          </div>
        )}

        {/* Login Button */}
        <button
          type="submit"
          className="w-full bg-white text-black font-semibold py-2.5 rounded-lg transition-all duration-300 hover:bg-zinc-200 hover:scale-[1.02] active:scale-100"
        >
          Login
        </button>
      </form>

      {/* Demo Accounts */}
      <div className="mt-4 bg-zinc-900 border border-zinc-800 rounded-xl p-4">
        <h2 className="text-white text-sm font-semibold mb-3">
          Demo Accounts
        </h2>

        <div className="space-y-2 text-xs">
          <div className="flex justify-between border-b border-zinc-800 pb-2">
            <span className="text-zinc-400">Admin</span>
            <span className="text-white">admin / admin123</span>
          </div>

          <div className="flex justify-between border-b border-zinc-800 pb-2">
            <span className="text-zinc-400">Frontend</span>
            <span className="text-white">hamza / employee123</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-400">Designer</span>
            <span className="text-white">sana / employee123</span>
          </div>
                <div className="flex justify-between">
            <span className="text-zinc-400">Backend Engineer</span>
            <span className="text-white">Bilal Raza / employee123</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);
  
}
