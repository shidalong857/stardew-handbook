import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useTheme } from '../context/ThemeContext.jsx'

export default function Header() {
  const { theme, toggleTheme } = useTheme()
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (search.trim()) {
      navigate(`/?q=${encodeURIComponent(search.trim())}`)
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-farm-header text-farm-headerText shadow-lg dark:bg-dark-bg/95 dark:text-dark-text">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-3 flex-wrap">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg hover:opacity-80 transition">
          <span className="text-2xl">🏡</span>
          <span className="hidden sm:inline">星露谷物语 游玩手册</span>
          <span className="sm:hidden">游玩手册</span>
        </Link>

        <div className="flex items-center gap-2 flex-1 sm:flex-none justify-end">
          <form onSubmit={handleSearch} className="flex items-center">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="搜索..."
              className="px-3 py-1.5 rounded-l-lg bg-white/15 border border-white/20 text-farm-headerText placeholder-white/50 focus:outline-none focus:bg-white/25 text-sm w-24 sm:w-36 dark:bg-dark-surface dark:border-dark-border dark:text-dark-text"
            />
            <button
              type="submit"
              className="px-3 py-1.5 bg-farm-green hover:bg-farm-green/90 rounded-r-lg text-sm transition"
            >
              🔍
            </button>
          </form>

          <button
            onClick={toggleTheme}
            className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 transition text-sm"
            aria-label="切换主题"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </header>
  )
}
