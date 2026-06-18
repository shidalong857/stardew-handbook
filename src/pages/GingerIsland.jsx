import PageHeader from '../components/PageHeader.jsx'

export default function GingerIsland() {
  return (
    <div className="animate-fadeIn">
      <PageHeader icon="🏝️" title="姜岛攻略" description="姜岛解锁与游戏指南" />

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">🚢 如何解锁姜岛</h2>
        <ul className="space-y-2 ml-6 list-disc text-farm-text dark:text-dark-text">
          <li><strong>第一步：</strong>完成社区中心/Joja超市后，收到威利的信件邀请</li>
          <li><strong>第二步：</strong>去海滩找威利，他会告诉你需要修复船</li>
          <li><strong>第三步：</strong>收集修复船只所需的材料：
            <ul className="ml-6 mt-2 list-disc text-sm">
              <li>200硬木（从大树桩和大原木获得）</li>
              <li>5铱锭（骷髅洞穴100+层开采铱矿）</li>
              <li>5电池组（雷雨天闪电劈避雷针/史莱姆球掉落）</li>
            </ul>
          </li>
          <li><strong>第四步：</strong>给罗宾钱，让她帮你修船（几天后完工）</li>
          <li><strong>第五步：</strong>去海滩登船，前往姜岛！</li>
        </ul>
      </div>

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">🗺️ 姜岛地图</h2>
        <table>
          <thead><tr><th>地点</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td>🏠 农场</td><td>可建造房屋，全年种植任意作物（最赚钱的地方！）</td></tr>
            <tr><td>🏖️ 西海滩</td><td>可接鹦鹉任务，解锁各种设施</td></tr>
            <tr><td>🌋 火山地牢</td><td>10层的地牢，里面有矮人商人，出售铱金工具等</td></tr>
            <tr><td>🐢 海龟岛</td><td>解锁海龟后可骑到其他海滩</td></tr>
            <tr><td>🦜 鹦鹉</td><td>完成鹦鹉任务解锁新区域/商店</td></tr>
            <tr><td>💎 姜岛矿场</td><td>深处采矿，有特殊矿脉</td></tr>
            <tr><td>🎣 深海钓鱼区</td><td>有姜岛专属鱼类</td></tr>
          </tbody>
        </table>
      </div>

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">⭐ 重要提示</h2>
        <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/20 border-l-4 border-farm-green dark:border-dark-green">
          <ul className="space-y-1 ml-4 list-disc text-sm text-farm-text dark:text-dark-text">
            <li><strong>姜岛农场</strong>：可全年种植任意作物，是后期赚钱的主要场所</li>
            <li><strong>推荐种植</strong>：上古水果（一次种植永久收获）→小桶酿酒</li>
            <li><strong>火山地牢</strong>：10层地牢，有传送门可在各层间传送</li>
            <li><strong>鹦鹉任务</strong>：完成后会解锁新商店和设施</li>
            <li><strong>金核桃</strong>：姜岛通用货币，完成任务获得</li>
          </ul>
        </div>
      </div>

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">🏖️ 岛屿度假村</h2>
        <p className="mb-3 text-farm-text dark:text-dark-text">在姜岛赚取足够的金核桃后，你可以邀请鹈鹕镇的村民来岛上度假！NPC们会在海滩活动，给他们送礼还能增加好感。</p>
      </div>
    </div>
  )
}
