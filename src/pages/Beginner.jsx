import PageHeader from '../components/PageHeader.jsx'

export default function Beginner() {
  return (
    <div className="animate-fadeIn">
      <PageHeader icon="🌱" title="新手指南" description="从第一天开始的入门指南" />

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">🎮 基础操作 (PC键鼠)</h2>
        <table>
          <tbody>
            <tr><th className="w-32">移动</th><td>W A S D</td></tr>
            <tr><th>使用工具 / 互动</th><td>鼠标左键 / C键</td></tr>
            <tr><th>打开菜单</th><td>Esc / E</td></tr>
            <tr><th>打开背包</th><td>Esc → 背包标签</td></tr>
            <tr><th>打开任务日志</th><td>F</td></tr>
            <tr><th>切换道具栏</th><td>鼠标滚轮 / 数字键1-9</td></tr>
          </tbody>
        </table>
      </div>

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">📋 第一天行动清单</h2>
        <ol className="space-y-2 ml-6 list-decimal text-farm-text dark:text-dark-text">
          <li><strong>清理农场垃圾</strong>：用镰刀割草、用斧头砍树枝、用镐敲石头</li>
          <li><strong>种植防风草种子</strong>：用锄头翻地 → 播种 → 用水壶浇水（共15个）</li>
          <li><strong>做任务</strong>：去镇上见所有人（慢慢来，熟悉小镇）</li>
          <li><strong>采集野生物品</strong>：地上的野花、野葱、贝壳等可卖钱</li>
          <li><strong>存钱</strong>：攒够300金币后去皮埃尔杂货店买更多种子</li>
        </ol>
      </div>

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">❤️ 生命值与 ⚡ 能量值</h2>
        <p className="mb-2"><strong>生命值</strong>：被怪物攻击会减少，降到0则昏迷。吃东西或在诊所治疗可恢复。</p>
        <p className="mb-3"><strong>能量值</strong>：使用工具会消耗能量，用完会进入"疲惫"状态（移速减半）。</p>
        <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/20 border-l-4 border-farm-green dark:border-dark-green">
          <strong className="text-farm-green dark:text-dark-green">💡 恢复能量小贴士：</strong>
          <ul className="mt-2 ml-4 space-y-1 text-farm-text dark:text-dark-text">
            <li>吃采集的野果、野葱、野山葵</li>
            <li>去澡堂泡温泉（夏季解锁后免费恢复）</li>
            <li>睡觉（凌晨2:00前必须上床，否则昏倒扣钱）</li>
            <li>制作工作小食（采集1级解锁，橡子+枫树种子+松果）</li>
          </ul>
        </div>
      </div>

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 card-shadow">
        <div className="p-3 rounded-lg bg-red-100 dark:bg-red-900/20 border-l-4 border-red-500">
          <strong className="text-red-600 dark:text-red-400">⚠️ 注意：</strong>
          <span className="ml-2 text-farm-text dark:text-dark-text">凌晨2:00还不睡觉会被强制送回家并扣10%金币（最多1000金）。不要贪活！</span>
        </div>
      </div>
    </div>
  )
}
