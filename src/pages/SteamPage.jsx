import PageHeader from '../components/PageHeader.jsx'

export default function SteamPage() {
  return (
    <div className="animate-fadeIn">
      <PageHeader icon="🎮" title="Steam版特性" description="成就系统、云存档、创意工坊Mod" />

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">🏆 Steam成就</h2>
        <p className="mb-3 text-farm-text dark:text-dark-text">Steam版有完整的成就系统（共49个）。</p>
        <p className="text-sm text-farm-text2 dark:text-dark-text2">
          点击左侧导航中的"成就追踪"查看完整成就列表和进度。
        </p>
      </div>

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">☁️ Steam云存档</h2>
        <p className="mb-3 text-farm-text dark:text-dark-text">自动同步存档到Steam云，换电脑也能继续玩。</p>
        <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/20 border-l-4 border-farm-green dark:border-dark-green text-sm text-farm-text dark:text-dark-text">
          💡 虽然Steam有云存档，但建议定期手动备份存档文件夹。Mod更新可能导致不兼容，重要存档务必多备份！
        </div>
      </div>

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">🔧 创意工坊Mod推荐</h2>
        <table>
          <thead><tr><th>Mod</th><th>功能</th></tr></thead>
          <tbody>
            <tr><td>SMAPI</td><td>Mod加载器（必须安装）</td></tr>
            <tr><td>UI Info Suite 2</td><td>显示作物信息、范围、NPC位置等</td></tr>
            <tr><td>Lookup Anything</td><td>按F1查看任何物品/人物详细信息</td></tr>
            <tr><td>NPC Map Locations</td><td>地图上实时显示NPC位置</td></tr>
            <tr><td>Automate</td><td>自动从箱子取材料加工，超方便</td></tr>
            <tr><td>Chests Anywhere</td><td>随时随地打开所有箱子</td></tr>
            <tr><td>Better Ranching</td><td>更好的挤奶/剪毛体验</td></tr>
            <tr><td>Tractor Mod</td><td>添加可驾驶的拖拉机，超级便利</td></tr>
          </tbody>
        </table>
      </div>

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">👥 在线联机 & 🖥️ Steam Deck</h2>
        <p className="mb-2 text-farm-text dark:text-dark-text">Steam版支持最多<strong>8人</strong>在线合作！通过Steam好友列表直接邀请，支持远程同乐。</p>
        <p className="mb-3 text-farm-text dark:text-dark-text">完美兼容Steam Deck，随时随地种田。已通过Steam Deck验证，手柄操作优化极佳。</p>
      </div>
    </div>
  )
}
