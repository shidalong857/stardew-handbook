import PageHeader from '../components/PageHeader.jsx'
import { useState } from 'react'
import { villagers } from '../data/villagers.js'

const seasonColors = {
  spring: 'bg-spring-bg text-spring-text',
  summer: 'bg-summer-bg text-summer-text',
  fall: 'bg-fall-bg text-fall-text',
  winter: 'bg-winter-bg text-winter-text',
}

const seasonOrder = ['spring', 'summer', 'fall', 'winter']
const seasonNames = { spring: '🌸 春季', summer: '☀️ 夏季', fall: '🍂 秋季', winter: '❄️ 冬季' }

export default function Birthdays() {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = villagers.filter(v => {
    if (filter !== 'all' && v.birthday.season !== filter) return false
    if (search && !v.name.toLowerCase().includes(search.toLowerCase())) return false
    return true
  }).sort((a, b) => {
    const seasonA = seasonOrder.indexOf(a.birthday.season)
    const seasonB = seasonOrder.indexOf(b.birthday.season)
    if (seasonA !== seasonB) return seasonA - seasonB
    return a.birthday.day - b.birthday.day
  })

  const grouped = filtered.reduce((acc, v) => {
    const s = v.birthday.season
    if (!acc[s]) acc[s] = []
    acc[s].push(v)
    return acc
  }, {})

  return (
    <div className="animate-fadeIn">
      <PageHeader icon="🎂" title="NPC生日" description="生日送礼效果是平时的8倍！一定要记好。" />

      <div className="flex flex-col md:flex-row gap-3 mb-5">
        <input
          type="text"
          placeholder="搜索村民名字..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="flex-1 px-4 py-2 rounded-lg bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border text-farm-text dark:text-dark-text"
        />
        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="px-4 py-2 rounded-lg bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border text-farm-text dark:text-dark-text"
        >
          <option value="all">全部季节</option>
          <option value="spring">春季</option>
          <option value="summer">夏季</option>
          <option value="fall">秋季</option>
          <option value="winter">冬季</option>
        </select>
      </div>

      {seasonOrder.map(season => {
        if (!grouped[season]) return null
        return (
          <div key={season} className="mb-6">
            <h2 className={`text-lg font-bold mb-3 inline-block px-3 py-1 rounded-lg ${seasonColors[season]}`}>
              {seasonNames[season]}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {grouped[season].map((v, i) => (
                <div key={i} className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-lg p-4 card-shadow flex items-start gap-3">
                  <span className="text-2xl">{v.emoji}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-farm-text dark:text-dark-text">{v.name}</h3>
                      <span className="text-sm text-farm-text2 dark:text-dark-text2">生日: {v.birthday.day}日</span>
                      {v.canMarry && <span className="text-xs bg-pink-200 dark:bg-pink-900/50 text-pink-700 dark:text-pink-300 px-2 py-0.5 rounded-full">可婚</span>}
                    </div>
                    <p className="text-sm text-farm-text2 dark:text-dark-text2 mt-1">
                      <strong>最爱：</strong>{v.loves?.join('、') || '无'}
                    </p>
                    {v.likes && (
                      <p className="text-sm text-farm-text2 dark:text-dark-text2"><strong>喜欢：</strong>{v.likes.join('、')}</p>
                    )}
                    <p className="text-xs text-farm-text2 dark:text-dark-text2 mt-1">📍 {v.address}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      })}

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mt-6 card-shadow">
        <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/20 border-l-4 border-farm-green dark:border-dark-green">
          <strong className="text-farm-green dark:text-dark-green">💡 生日送礼Tips：</strong>
          <ul className="mt-2 ml-4 space-y-1 text-farm-text dark:text-dark-text text-sm">
            <li>生日送最爱礼物 = 平时×8倍好感（约640好感值）</li>
            <li>送铱星品质礼物再×1.5倍</li>
            <li>五彩碎片和兔子的脚是大多数人的最爱（少数例外）</li>
            <li>记得提前准备礼物！杂货店和旅行商人可能有货</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
