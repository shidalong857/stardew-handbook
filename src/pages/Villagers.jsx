import PageHeader from '../components/PageHeader.jsx'
import { villagers } from '../data/villagers.js'

export default function Villagers() {
  const marriageable = villagers.filter(v => v.canMarry)
  const nonMarriageable = villagers.filter(v => !v.canMarry)

  return (
    <div className="animate-fadeIn">
      <PageHeader icon="💬" title="村民关系" description="鹈鹕镇30+居民。通过交谈、送礼、完成任务提升好感。" />

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">💒 12位可婚NPC</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {marriageable.map((v, i) => (
            <div key={i} className="p-3 rounded-lg border border-farm-border dark:border-dark-border bg-farm-bg dark:bg-dark-bg">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{v.emoji}</span>
                <div>
                  <h3 className="font-bold text-farm-text dark:text-dark-text">{v.name}</h3>
                  <span className="text-xs text-farm-text2 dark:text-dark-text2">生日: {v.birthday.season} {v.birthday.day}日</span>
                </div>
              </div>
              <p className="text-sm mt-2 text-farm-text2 dark:text-dark-text2"><strong>最爱：</strong>{v.loves?.join('、') || '无'}</p>
              <p className="text-xs text-farm-text2 dark:text-dark-text2">📍 {v.address}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">👥 其他村民</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          {nonMarriageable.map((v, i) => (
            <div key={i} className="p-2 rounded-lg border border-farm-border dark:border-dark-border bg-farm-bg dark:bg-dark-bg">
              <div className="flex items-center gap-2">
              <span>{v.emoji}</span>
              <span className="font-bold text-farm-text dark:text-dark-text">{v.name}</span>
              <span className="text-xs text-farm-text2 dark:text-dark-text2">{v.birthday.season} {v.birthday.day}日</span>
              </div>
              <p className="text-xs mt-1 text-farm-text2 dark:text-dark-text2">最爱: {v.loves?.slice(0, 10).join('、') || '无'}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 card-shadow">
        <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/20 border-l-4 border-farm-green dark:border-dark-green">
          <strong className="text-farm-green dark:text-dark-green">💡 好感度速成技巧：</strong>
          <ul className="mt-2 ml-4 space-y-1 text-sm text-farm-text dark:text-dark-text">
            <li>每周可以送2次礼，生日送礼效果×8倍！务必记生日</li>
            <li>每天对话一次+20好感（不对话每天-2）</li>
            <li>花舞节邀请舞伴+1❤好感</li>
            <li>完成布告栏任务+150好感</li>
            <li>电影院（解锁后）可邀请NPC看电影</li>
          </ul>
        </div>
        <div className="mt-4 p-3 rounded-lg bg-blue-100 dark:bg-blue-900/20 border-l-4 border-farm-blue dark:border-dark-blue">
          <strong className="text-farm-blue dark:text-dark-blue">💝 通用好感礼物：</strong>
          <ul className="mt-2 ml-4 space-y-1 text-sm text-farm-text dark:text-dark-text">
            <li>🎁 最爱礼物：五彩碎片、兔子的脚</li>
            <li>👍 喜欢礼物：大部分烹饪、花、宝石</li>
            <li>⚠️ 特别注意：除了少数人，大部分NPC讨厌生鱼、虫肉、电池</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
