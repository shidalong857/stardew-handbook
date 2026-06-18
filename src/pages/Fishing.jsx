import PageHeader from '../components/PageHeader.jsx'

const fishTypes = [
  { name: '绯红鱼', season: '夏', location: '海滩东侧码头（钓鱼区5）', difficulty: '⭐⭐⭐⭐⭐' },
  { name: '鮟鱇鱼', season: '秋', location: '鹈鹕镇河流（Joja超市北侧桥）', difficulty: '⭐⭐⭐⭐' },
  { name: '冰柱鱼', season: '冬', location: '煤矿森林箭头岛南端', difficulty: '⭐⭐⭐⭐' },
  { name: '变种鲤鱼', season: '全年', location: '下水道', difficulty: '⭐⭐⭐⭐⭐' },
  { name: '冰川鱼', season: '冬', location: '煤矿森林箭头岛最南端', difficulty: '⭐⭐⭐⭐⭐' },
]

const rods = [
  { name: '训练用鱼竿', price: '25g', feature: '只能钓基础鱼，绿条=5级大小，新手神器' },
  { name: '竹鱼竿', price: '500g', feature: '基础鱼竿' },
  { name: '玻璃纤维鱼竿', price: '1800g', feature: '可使用鱼饵' },
  { name: '铱金鱼竿', price: '7500g', feature: '可使用鱼饵+1个渔具' },
  { name: '高级铱金鱼竿', price: '-', feature: '可使用鱼饵+2个渔具 ⭐最强' },
]

const tackles = [
  { name: '陷阱浮标', effect: '鱼逃跑时进度条下降速度-66%。⭐新手首选！' },
  { name: '软木塞浮标', effect: '绿条尺寸增大（更容易兜住鱼）' },
  { name: '优质浮标', effect: '提高鱼的基础品质一级' },
  { name: '寻宝者', effect: '增加宝箱出现几率，且鱼不会逃跑（收集宝箱时）' },
]

export default function Fishing() {
  return (
    <div className="animate-fadeIn">
      <PageHeader icon="🎣" title="钓鱼攻略" description="前期重要收入来源！" />

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">🎣 鱼竿一览</h2>
        <table>
          <thead><tr><th>鱼竿</th><th>价格</th><th>特点</th></tr></thead>
          <tbody>
            {rods.map((r, i) => (
              <tr key={i}><td>{r.name}</td><td>{r.price}</td><td>{r.feature}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">🐟 传说鱼类 (每季一条，只能钓一次)</h2>
        <table>
          <thead><tr><th>鱼名</th><th>季节</th><th>位置</th><th>难度</th></tr></thead>
          <tbody>
            {fishTypes.map((f, i) => (
              <tr key={i}><td>{f.name}</td><td>{f.season}</td><td>{f.location}</td><td>{f.difficulty}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">🛠️ 渔具推荐</h2>
        <table>
          <thead><tr><th>渔具</th><th>效果</th></tr></thead>
          <tbody>
            {tackles.map((t, i) => (
              <tr key={i}><td>{t.name}</td><td>{t.effect}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 card-shadow">
        <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/20 border-l-4 border-farm-green dark:border-dark-green">
          <strong className="text-farm-green dark:text-dark-green">💡 钓鱼小技巧：</strong>
          <ul className="mt-2 ml-4 space-y-1 text-sm text-farm-text dark:text-dark-text">
            <li>新手期用训练用鱼竿练手，非常简单</li>
            <li>朝水中有气泡的地方抛竿，咬钩速度×4倍</li>
            <li>尽量往离岸远处抛竿，钓鱼区等级更高=鱼品质更好</li>
            <li>吃海泡布丁(+4钓鱼)或鳟鱼汤(+1钓鱼)临时提升等级</li>
            <li>冬季去夜市(15-17日)坐潜水艇钓稀有鱼</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
