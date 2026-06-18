import PageHeader from '../components/PageHeader.jsx'
import { achievements } from '../data/achievements.js'
import { useAchievements } from '../context/AchievementsContext.jsx'

export default function Achievements() {
  const { completed, toggleAchievement } = useAchievements()
  const totalCount = achievements.length
  const completedCount = completed.length
  const percent = Math.round((completedCount / totalCount) * 100)

  return (
    <div className="animate-fadeIn">
      <PageHeader icon="🏆" title="成就追踪" description="Steam成就完整列表与个人进度" />

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">📊 总进度</h2>
        <div className="flex items-center gap-4 mb-3">
          <div className="text-3xl font-bold text-farm-green dark:text-dark-green">{percent}%</div>
          <div className="flex-1 h-6 bg-farm-border/50 dark:bg-dark-border/50 rounded-full overflow-hidden">
            <div className="h-full bg-farm-green dark:bg-dark-green transition-all" style={{ width: `${percent}%` }}></div>
          </div>
          <div className="text-sm text-farm-text2 dark:text-dark-text2">{completedCount}/{totalCount}</div>
        </div>
        <p className="text-sm text-farm-text2 dark:text-dark-text2">点击成就名称切换已完成/未完成状态，数据保存在本地浏览器中。</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {achievements.map((a, i) => {
          const done = completed.includes(a.id)
          return (
            <button
              key={i}
              onClick={() => toggleAchievement(a.id)}
              className={`text-left p-4 rounded-lg border-2 transition ${
                done
                  ? 'border-farm-green dark:border-dark-green bg-green-50 dark:bg-green-900/30'
                  : 'border-farm-border dark:border-dark-border bg-farm-bg dark:bg-dark-bg hover:border-farm-green/50'
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{done ? '✅' : '⬜'}</span>
                <div className="flex-1">
                  <h3 className="font-bold text-farm-text dark:text-dark-text">{a.icon} {a.name}</h3>
                  <p className="text-sm text-farm-text2 dark:text-dark-text2 mt-1">{a.condition}</p>
                  <p className="text-xs text-farm-text2 dark:text-dark-text2 mt-1">稀有度: {a.rarity}</p>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
