import PageHeader from '../components/PageHeader.jsx'
import { skills } from '../data/skills.js'

export default function Skills() {
  return (
    <div className="animate-fadeIn">
      <PageHeader icon="⭐" title="技能与职业" description="5大技能系统与职业选择推荐" />

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">经验值表 (每级所需)</h2>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr><th>等级</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr>
            </thead>
            <tbody>
              <tr><td>升级需</td><td>100</td><td>280</td><td>390</td><td>530</td><td>850</td><td>1150</td><td>1500</td><td>2100</td><td>3100</td><td>5000</td></tr>
              <tr><td>累计</td><td>100</td><td>380</td><td>770</td><td>1300</td><td>2150</td><td>3300</td><td>4800</td><td>6900</td><td>10000</td><td>15000</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-farm-text2 dark:text-dark-text2 mt-2">10级后还有"精通"系统，可在秘密森林的精通山洞继续提升。</p>
      </div>

      {skills.map((s, i) => (
        <div key={i} className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
          <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">
            <span className="mr-2">{s.emoji}</span>{s.name}
          </h2>
          <p className="mb-4 text-farm-text dark:text-dark-text">{s.description}</p>

          <h3 className="font-bold mb-2 text-farm-text dark:text-dark-text">5级职业 (二选一)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
            {s.level5.map((p, j) => (
              <div key={j} className={`p-3 rounded-lg border-2 ${p.recommended ? 'border-farm-green dark:border-dark-green bg-green-50 dark:bg-green-900/30' : 'border-farm-border dark:border-dark-border'}`}>
                <div className="font-bold text-farm-text dark:text-dark-text">{p.name} {p.recommended && '⭐'}</div>
                <div className="text-sm text-farm-text2 dark:text-dark-text2">{p.effect}</div>
              </div>
            ))}
          </div>

          <h3 className="font-bold mb-2 text-farm-text dark:text-dark-text">10级职业 (根据5级选择分支)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {s.level10.map((p, j) => (
              <div key={j} className={`p-3 rounded-lg border-2 ${p.recommended ? 'border-farm-green dark:border-dark-green bg-green-50 dark:bg-green-900/30' : 'border-farm-border dark:border-dark-border'}`}>
                <div className="text-xs text-farm-text2 dark:text-dark-text2 mb-1">分支: {p.branch || '通用'}</div>
                <div className="font-bold text-farm-text dark:text-dark-text">{p.name} {p.recommended && '⭐'}</div>
                <div className="text-sm text-farm-text2 dark:text-dark-text2">{p.effect}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
