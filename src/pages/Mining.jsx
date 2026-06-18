import PageHeader from '../components/PageHeader.jsx'

export default function Mining() {
  return (
    <div className="animate-fadeIn">
      <PageHeader icon="⛏️" title="采矿与战斗攻略" description="矿井120层+骷髅洞穴" />

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">⛏️ 矿井 (共120层)</h2>
        <p className="mb-3 text-farm-text dark:text-dark-text">矿井位于深山北侧，每5层一个电梯存档点。目标是下到120层获得头骨钥匙。</p>
        <table>
          <thead><tr><th>层段</th><th>主题</th><th>主要矿物</th><th>主要怪物</th></tr></thead>
          <tbody>
            <tr><td>1-39</td><td>棕色土矿</td><td>铜矿、煤</td><td>绿史莱姆、掘地虫、岩石蟹</td></tr>
            <tr><td>40-79</td><td>冰层</td><td>铁矿、煤、晶球</td><td>蓝史莱姆、沙尘精灵、蝙蝠</td></tr>
            <tr><td>80-119</td><td>岩浆层</td><td>金矿、煤</td><td>红史莱姆、暗影狂徒、骷髅</td></tr>
            <tr><td>120</td><td>⭐终点</td><td>—</td><td>获得头骨钥匙</td></tr>
          </tbody>
        </table>
      </div>

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">💀 骷髅洞穴 (沙漠，无限层)</h2>
        <p className="mb-3 text-farm-text dark:text-dark-text">拿到头骨钥匙后，去沙漠矿井解锁。目标：尽可能深挖获取铱矿。没有电梯！</p>
        <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/20 border-l-4 border-farm-green dark:border-dark-green">
          <strong className="text-farm-green dark:text-dark-green">💡 骷髅洞穴生存指南：</strong>
          <ul className="mt-2 ml-4 space-y-1 text-sm text-farm-text dark:text-dark-text">
            <li>带足楼梯(99石头=1楼梯)，遇到困难层直接跳过</li>
            <li>带炸弹(樱桃炸弹→炸弹→超级炸弹)，炸矿效率远胜镐</li>
            <li>带补血食物(奶酪最好，金/铱星奶酪回血超多)</li>
            <li>在幸运日（电视看占卜）下矿，铱矿出现率更高</li>
            <li>武器推荐：银河剑（用五彩碎片在沙漠三柱处获取）</li>
          </ul>
        </div>
      </div>

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">⚔️ 武器类型</h2>
        <table>
          <thead><tr><th>类型</th><th>特点</th></tr></thead>
          <tbody>
            <tr><td>🗡️ 剑</td><td>平衡，攻击范围大，可格挡。⭐主流选择</td></tr>
            <tr><td>🔨 锤</td><td>伤害高，可范围击退但速度慢，右键蓄力可特殊技能</td></tr>
            <tr><td>🔪 匕首</td><td>攻速极快，右键可快速连刺，但范围小</td></tr>
            <tr><td>🏹 弹弓</td><td>远程攻击，用石头或爆弹做弹药</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
