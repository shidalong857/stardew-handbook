import PageHeader from '../components/PageHeader.jsx'

export default function Overview() {
  return (
    <div className="animate-fadeIn">
      <PageHeader icon="📋" title="游戏概况" description="Stardew Valley 是由 ConcernedApe (Eric Barone) 独立开发的开放式乡村生活角色扮演游戏。" />

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">游戏介绍</h2>
        <p className="mb-3 text-farm-text dark:text-dark-text">
          你继承了爷爷在星露谷的旧农场，从一把旧工具和几枚硬币开始，把杂草丛生的荒地变成繁荣的家园。你可以：
        </p>
        <ul className="space-y-2 ml-4 text-farm-text dark:text-dark-text">
          <li>🌾 种植作物、饲养动物、建造农场设施</li>
          <li>⛏️ 深入矿井探险，收集矿石和宝藏</li>
          <li>🎣 在河流、湖泊和海洋中钓鱼</li>
          <li>💬 与鹈鹕镇30多位居民交朋友、恋爱、结婚</li>
          <li>🍳 烹饪美食、打造物品、完成收集包</li>
          <li>🎉 参加节日活动，体验小镇生活</li>
        </ul>
      </div>

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">基本信息</h2>
        <table>
          <tbody>
            <tr><th className="w-32">开发者</th><td>ConcernedApe (Eric Barone)</td></tr>
            <tr><th>发售日</th><td>2016年2月27日</td></tr>
            <tr><th>当前版本</th><td>v1.6.15 (2024年12月20日更新)</td></tr>
            <tr><th>平台</th><td>Steam / GOG / WeGame / Switch / PS4 / Xbox / iOS / Android</td></tr>
            <tr><th>支持语言</th><td>简体中文、英语、日语、韩语等13种语言</td></tr>
            <tr><th>游戏模式</th><td>单人 / 在线合作 (最多8人)</td></tr>
            <tr><th>Steam评价</th><td>好评如潮 (98%+ 好评)</td></tr>
          </tbody>
        </table>
        <div className="mt-4 p-3 rounded-lg bg-green-100 dark:bg-green-900/20 border-l-4 border-farm-green dark:border-dark-green">
          <strong className="text-farm-green dark:text-dark-green">💡 Steam版优势：</strong>
          <span className="ml-2 text-farm-text dark:text-dark-text">支持Steam云存档、成就系统、创意工坊(Mod)、远程同乐、Steam Deck完美兼容。</span>
        </div>
      </div>
    </div>
  )
}
