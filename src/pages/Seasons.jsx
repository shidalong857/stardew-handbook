import PageHeader from '../components/PageHeader.jsx'
import { seasons } from '../data/seasons.js'

function SeasonCard({ seasonKey, season }) {
  const colorMap = {
    spring: 'bg-spring-bg text-spring-text',
    summer: 'bg-summer-bg text-summer-text',
    fall: 'bg-fall-bg text-fall-text',
    winter: 'bg-winter-bg text-winter-text',
  }
  return (
    <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
      <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">
        <span className={`inline-block px-2 py-1 rounded-lg ${colorMap[seasonKey]} mr-2 text-sm`}>
          {season.emoji} {season.name}
        </span>
      </h2>
      <p className="mb-3 text-farm-text dark:text-dark-text">{season.description}</p>

      <h3 className="font-bold mt-4 mb-2 text-farm-text dark:text-dark-text">🎉 节日活动</h3>
      <table>
        <thead>
          <tr><th>日期</th><th>节日</th><th>亮点</th></tr>
        </thead>
        <tbody>
          {season.festivals.map((f, i) => (
            <tr key={i}><td>{f.day}日</td><td>{f.name}</td><td>{f.highlight}</td></tr>
          ))}
        </tbody>
      </table>

      <h3 className="font-bold mt-4 mb-2 text-farm-text dark:text-dark-text">💡 季节要点</h3>
      <ul className="space-y-1 ml-6 list-disc text-farm-text dark:text-dark-text">
        {season.notes.map((n, i) => <li key={i}>{n}</li>)}
      </ul>
    </div>
  )
}

export default function Seasons() {
  return (
    <div className="animate-fadeIn">
      <PageHeader icon="📅" title="季节日历与节日" description="星露谷一年有4个季节，每个季节28天。" />

      {Object.entries(seasons).map(([key, val]) => (
        <SeasonCard key={key} seasonKey={key} season={val} />
      ))}
    </div>
  )
}
