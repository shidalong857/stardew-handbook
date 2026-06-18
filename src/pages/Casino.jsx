import PageHeader from '../components/PageHeader.jsx'

export default function Casino() {
  return (
    <div className="animate-fadeIn">
      <PageHeader icon="🎰" title="赌场游戏" description="枢纽石、21点、老虎机玩法" />

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">🔓 如何解锁赌场</h2>
        <ul className="space-y-2 ml-6 list-disc text-farm-text dark:text-dark-text">
          <li><strong>第一步：</strong>完成社区中心</li>
          <li><strong>第二步：</strong>沙漠商店旁边有个神秘商人，他会给你一张"幸运兔脚"</li>
          <li><strong>第三步：</strong>去沙漠找神秘商人，购买"俱乐部会员卡"（10000金币）</li>
          <li><strong>第四步：</strong>拥有会员卡后即可进入沙漠赌场！</li>
        </ul>
      </div>

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 mb-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">🎲 游戏介绍</h2>

        <h3 className="font-bold mt-3 mb-2 text-farm-text dark:text-dark-text">枢纽石 (Calico Jack)</h3>
        <table>
          <thead><tr><th>项目</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td>玩法</td><td>类似石头剪刀布，选3个图案，系统也选3个，比较谁更大</td></tr>
            <tr><td>投注</td><td>100-1000金币每次</td></tr>
            <tr><td>获胜几率</td><td>约50%，幸运日更高</td></tr>
            <tr><td>奖励</td><td>金币+稀有物品</td></tr>
          </tbody>
        </table>

        <h3 className="font-bold mt-4 mb-2 text-farm-text dark:text-dark-text">21点 (Blackjack)</h3>
        <table>
          <thead><tr><th>项目</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td>玩法</td><td>标准21点：尽量接近21点但不超过</td></tr>
            <tr><td>投注</td><td>100-1000金币每次</td></tr>
            <tr><td>技巧</td><td>17点以上停牌，12点以下要牌</td></tr>
            <tr><td>获胜几率</td><td>约42%（庄家有优势）</td></tr>
          </tbody>
        </table>

        <h3 className="font-bold mt-4 mb-2 text-farm-text dark:text-dark-text">老虎机 (Slots)</h3>
        <table>
          <thead><tr><th>项目</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td>玩法</td><td>三个转轮匹配相同图案</td></tr>
            <tr><td>投注</td><td>10-100金币每次</td></tr>
            <tr><td>最高奖</td><td>三个樱桃=1000倍奖励！</td></tr>
            <tr><td>获胜几率</td><td>低但可能大奖</td></tr>
          </tbody>
        </table>
      </div>

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 card-shadow">
        <div className="p-3 rounded-lg bg-red-100 dark:bg-red-900/20 border-l-4 border-red-500">
          <strong className="text-red-600 dark:text-red-400">⚠️ 赌场注意事项：</strong>
          <ul className="mt-2 ml-4 space-y-1 text-sm text-farm-text dark:text-dark-text">
            <li>幸运日去赌场（看电视频道占卜），胜率更高</li>
            <li>不要把所有钱投入赌场，娱乐为主</li>
            <li>赌场最大的好处是可以购买稀有物品（如星之果实、铱金洒水器图纸）</li>
            <li>长期来看，赌场数学期望为负，最终会输钱，不要沉迷！</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
