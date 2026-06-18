import PageHeader from '../components/PageHeader.jsx'

const products = [
  { name: '杨桃酒(铱星)', raw: '铱星杨桃', price: '6300g', device: '小桶→酒窖木桶' },
  { name: '上古水果酒', raw: '上古水果', price: '2310g', device: '小桶' },
  { name: '杨桃酒(普通)', raw: '杨桃', price: '3150g', device: '小桶' },
  { name: '山羊奶酪(铱星)', raw: '大型山羊奶', price: '1120g', device: '压酪机→酒窖木桶' },
  { name: '松露油', raw: '松露', price: '1491g', device: '产油机' },
  { name: '布料', raw: '羊毛', price: '658g', device: '织布机' },
]

export default function Money() {
  return (
    <div className="animate-fadeIn">
      <PageHeader icon="💰" title="赚钱秘籍" description="从零到百万金币" />

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">🌱 前期 (春1-夏)</h2>
        <ul className="space-y-2 ml-6 list-disc text-farm-text dark:text-dark-text">
          <li><strong>钓鱼</strong>是前期最赚钱方式！山间湖泊钓大嘴鲈鱼，雨天河流钓鲶鱼</li>
          <li>复活节买<strong>草莓种子</strong>，种下去持续收获</li>
          <li>采集野果野菜全部卖掉（初期别囤）</li>
          <li>攒钱买<strong>24格背包</strong>(2000g)，然后升级工具</li>
        </ul>
      </div>

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">📈 中期 (夏-秋)</h2>
        <ul className="space-y-2 ml-6 list-disc text-farm-text dark:text-dark-text">
          <li>大面积种植蓝莓(夏)/蔓越莓(秋)，用<strong>优质洒水器</strong>自动化</li>
          <li>建<strong>小桶(Keg)</strong>→把水果酿成酒，价格×3</li>
          <li>养鸡→做<strong>蛋黄酱</strong>，养牛→做<strong>奶酪</strong>（工匠职业+40%）</li>
          <li>修好<strong>温室</strong>（茶水间收集包）→种杨桃/上古水果</li>
        </ul>
      </div>

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">🚀 后期 (冬+)</h2>
        <ul className="space-y-2 ml-6 list-disc text-farm-text dark:text-dark-text">
          <li><strong>上古水果酿酒流</strong>：温室+姜岛全种上古水果→小桶酿酒</li>
          <li><strong>松露农场</strong>：养大量猪→野外捡松露→松露油(1491g)</li>
          <li><strong>铱矿致富</strong>：骷髅洞穴深挖→铁匠职业→卖铱锭</li>
          <li><strong>鱼子酱</strong>：养鲟鱼→鱼子→腌制→鱼子酱(500g+)</li>
        </ul>
      </div>

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">🏆 最高利润产物排名 (工匠职业)</h2>
        <table>
          <thead><tr><th>产品</th><th>原料</th><th>售价</th><th>设备</th></tr></thead>
          <tbody>
            {products.map((p, i) => (
              <tr key={i}><td>{p.name}</td><td>{p.raw}</td><td>{p.price}</td><td>{p.device}</td></tr>
            ))}
          </tbody>
        </table>
        <div className="mt-4 p-3 rounded-lg bg-green-100 dark:bg-green-900/20 border-l-4 border-farm-green dark:border-dark-green">
          <strong className="text-farm-green dark:text-dark-green">💡 终极赚钱秘籍：</strong>
          <span className="ml-2 text-farm-text dark:text-dark-text">温室+姜岛全部种上古水果（一次种植永久收获）→小屋装满小桶酿酒。一周收一次酒，轻松百万金币！</span>
        </div>
      </div>
    </div>
  )
}
