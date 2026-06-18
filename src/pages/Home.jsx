import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ModuleCard from '../components/ModuleCard.jsx'
import { modules } from '../data/modules.js'

export default function Home() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') || ''
  const [searchTerm, setSearchTerm] = useState(query)

  useEffect(() => {
    setSearchTerm(query)
  }, [query])

  const filtered = useMemo(() => {
    if (!searchTerm.trim()) return modules
    const q = searchTerm.toLowerCase()
    return modules.filter(m =>
      m.title.toLowerCase().includes(q) ||
      m.description.toLowerCase().includes(q) ||
      m.id.toLowerCase().includes(q)
    )
  }, [searchTerm])

  const handleSearch = (e) => {
    const val = e.target.value
    setSearchTerm(val)
    if (val) {
      params.set('q', val)
      setParams(params)
    } else {
      params.delete('q')
      setParams(params)
    }
  }

  return (
    <div className="animate-fadeIn">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-3 text-farm-text dark:text-dark-text">
          🏡 星露谷物语 游玩手册
        </h1>
        <p className="text-farm-text2 dark:text-dark-text2 max-w-2xl mx-auto">
          完整的 Stardew Valley Steam 版游戏攻略，涵盖种植、钓鱼、采矿、村民关系、赚钱秘籍等全部内容
        </p>
      </div>

      <div className="mb-6 max-w-xl mx-auto">
        <input
          type="text"
          value={searchTerm}
          onChange={handleSearch}
          placeholder="搜索模块..."
          className="w-full px-4 py-2.5 rounded-lg bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border text-farm-text dark:text-dark-text placeholder-farm-text2 dark:placeholder-dark-text2 focus:outline-none focus:border-farm-green dark:focus:border-dark-green"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-12 text-farm-text2 dark:text-dark-text2">
          <p className="text-4xl mb-3">🔍</p>
          <p>没有找到相关模块</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map(m => (
            <ModuleCard key={m.id} {...m} />
          ))}
        </div>
      )}
    </div>
  )
}
