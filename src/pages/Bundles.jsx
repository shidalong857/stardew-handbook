import PageHeader from '../components/PageHeader.jsx'
import { bundles } from '../data/bundles.js'

export default function Bundles() {
  return (
    <div className="animate-fadeIn">
      <PageHeader icon="📦" title="收集包指南" description="社区中心所有收集包完成条件" />

      {bundles.map((room, i) => (
        <div key={i} className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
          <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">
            <span className="mr-2">{room.emoji}</span>{room.room}
          </h2>
          <p className="mb-3 text-sm text-farm-text2 dark:text-dark-text2">
            完成后解锁: <strong>{room.unlocks}</strong>
          </p>
          <table>
            <thead><tr><th>收集包名称</th><th>所需物品</th><th>奖励</th></tr></thead>
            <tbody>
              {room.bundles.map((b, j) => (
                <tr key={j}>
                  <td className="font-bold">{b.name}</td>
                  <td>{b.items}</td>
                  <td>{b.reward}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  )
}
