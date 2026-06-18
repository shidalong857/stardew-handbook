import PageHeader from '../components/PageHeader.jsx'
import { crops } from '../data/crops.js'

const seasonColors = {
  spring: 'bg-spring-bg text-spring-text',
  summer: 'bg-summer-bg text-summer-text',
  fall: 'bg-fall-bg text-fall-text',
  winter: 'bg-winter-bg text-winter-text',
}
const seasonNames = { spring: '🌸 春季', summer: '☀️ 夏季', fall: '🍂 秋季', greenhouse: '🏠 温室' }

export default function Crops() {
  return (
    <div className="animate-fadeIn">
      <PageHeader icon="🌽" title="作物大全" description="各季节收益率最高的推荐作物" />

      {Object.entries(crops).map(([season, list]) => (
        <div key={season} className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
          <h2 className={`text-lg font-bold mb-3 inline-block px-3 py-1 rounded-lg ${seasonColors[season] || 'bg-farm-bg text-farm-text'}`}>
            {seasonNames[season]}
          </h2>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th>作物</th>
                  <th>种子价</th>
                  <th>生长</th>
                  <th>售价</th>
                  <th>日收益</th>
                  <th>备注</th>
                </tr>
              </thead>
              <tbody>
                {list.map((c, i) => (
                  <tr key={i}>
                    <td>{c.emoji} {c.name}</td>
                    <td>{c.seedPrice}g</td>
                    <td>{c.growth}天{c.regrow ? ` (再${c.regrowDays}天)` : ''}</td>
                    <td>{c.sellPrice}g</td>
                    <td>{c.dailyProfit}g/天</td>
                    <td>{c.note || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 card-shadow">
        <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/20 border-l-4 border-farm-green dark:border-dark-green">
          <strong className="text-farm-green dark:text-dark-green">💡 种植技巧：</strong>
          <ul className="mt-2 ml-4 space-y-1 text-sm text-farm-text dark:text-dark-text">
            <li>优先买草莓种子(复活节13日)、蓝莓种子(夏)、蔓越莓种子(秋)</li>
            <li>用洒水器自动浇水，节省时间和体力</li>
            <li>用肥料提高作物品质，高品质卖价更高</li>
            <li>温室（完成茶水间收集包后获得）可全年种植任意作物</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
