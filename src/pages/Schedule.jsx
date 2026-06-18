import PageHeader from '../components/PageHeader.jsx'

const scheduleData = {
  spring: {
    name: '🌸 春季 — 开荒起步',
    days: [
      { day: 1, note: '⭐', content: '清理农场垃圾，种15个防风草，去镇上认识所有人' },
      { day: 2, content: '去海滩领竹鱼竿（威利来信），下午钓鱼赚钱' },
      { day: 3, content: '☔ 固定雨天，去河边钓鲶鱼（雨天限定，高价值），不用浇水' },
      { day: 4, content: '🎂 肯特生日，浇水+钓鱼，翻地准备第二批作物' },
      { day: 5, content: '🚌 社区中心解锁，去镇上触发社区中心剧情' },
      { day: 6, content: '日常农活 + 采矿（至少下到5层）' },
      { day: 7, content: '🎂 刘易斯生日，送刘易斯礼物，继续采矿冲铜矿' },
      { day: 8, content: '收防风草，补种土豆或甘蓝菜' },
      { day: 9, content: '浇水钓鱼，攒钱买24格背包(2000g)' },
      { day: 10, content: '🎂 文森特生日，送葡萄，继续采矿攒铜锭' },
      { day: 11, content: '日常农活+钓鱼，皮埃尔关门注意' },
      { day: 12, content: '收花椰菜，挖矿冲40层' },
      { day: 13, content: '🥚 复活节，参加活动，⭐务必买草莓种子！越多越好' },
      { day: 14, content: '🎂 海莉生日，种下昨天买的草莓种子' },
      { day: 15, content: '野外灌木结树莓（持续4天），疯狂采集卖掉' },
      { day: 16, content: '采集树莓+继续采矿，争取做出优质洒水器' },
      { day: 17, content: '树莓日，冲矿80层（金矿层）' },
      { day: 18, content: '🎂 潘姆生日，最后一天树莓，送潘姆防风草' },
      { day: 19, content: '收草莓（第一批），补种夏季作物准备' },
      { day: 20, content: '🎂 谢恩生日，送谢恩啤酒，日常农活' },
      { day: 21, content: '钓鱼赚钱，为夏季大面积种植攒钱' },
      { day: 22, content: '采矿/钓鱼，继续攒钱' },
      { day: 23, content: '⭐ 清仓！卖掉所有春季作物，明天季节转换枯萎' },
      { day: 24, content: '💃 花舞节，参加活动，邀请好感最高的单身NPC跳舞' },
      { day: 25, content: '清理枯萎作物，翻地准备夏季' },
      { day: 26, content: '🎂 皮埃尔生日，送礼物，继续翻地' },
      { day: 27, content: '🎂 艾米丽生日，送紫水晶，翻好所有地' },
      { day: 28, content: '⭐ 春季最后一天！检查是否遗漏作物，准备好夏季种子和金币' },
    ],
  },
  summer: {
    name: '☀️ 夏季 — 财富爆发',
    days: [
      { day: 1, content: '⭐ 种蓝莓！去皮埃尔买够蓝莓种子全部种下' },
      { day: 2, content: '浇水、钓鱼、采矿' },
      { day: 3, content: '🚂 温泉解锁，地震后去深山，温泉开放免费恢复能量' },
      { day: 4, content: '🎂 贾斯生日，送粉红蛋糕，日常农活' },
      { day: 5, content: '采矿冲80-90层，获取金矿' },
      { day: 6, content: '钓鱼或继续采矿' },
      { day: 7, content: '日常农活，注意蓝莓快收获了（13天成熟）' },
      { day: 8, content: '🎂 格斯生日，送钻石或鱼肉卷' },
      { day: 9, content: '钓鱼/采矿' },
      { day: 10, content: '🎂 玛鲁生日，送电池或草莓' },
      { day: 11, content: '🍲 夏威夷宴会，参加活动，带金/铱星食材进汤' },
      { day: 12, content: '雷雨天上山采蝙蝠菇，做避雷针（采集6级）' },
      { day: 13, content: '🎂 亚历克斯生日，送完美早餐，蓝莓开始收获！' },
      { day: 14, content: '⭐ 蓝莓持续收获，攒钱升级房屋/建鸡舍' },
      { day: 15, content: '收获日+继续攒钱' },
      { day: 16, content: '⭐ 建小桶(Keg)（耕种8级解锁），开始酿酒' },
      { day: 17, content: '🎂 山姆生日，送披萨/仙人掌果子，升级鸡舍' },
      { day: 18, content: '日常农活' },
      { day: 19, content: '🎂 德米特里厄斯生日，送草莓' },
      { day: 20, content: '🐟 鳟鱼大赛，参加钓鱼比赛(20-21日)' },
      { day: 21, content: '鳟鱼大赛第二天' },
      { day: 22, content: '🎂 矮人生日，送紫水晶/绿宝石' },
      { day: 23, content: '日常，注意准备秋季' },
      { day: 24, content: '🎂 威利生日，送鲶鱼或钻石' },
      { day: 25, content: '⭐ 卖掉夏季作物存货（除酿酒原料），清仓准备秋季' },
      { day: 26, content: '🎂 雷欧生日，送鸭毛或芒果' },
      { day: 27, content: '清理枯萎作物，翻地备秋季' },
      { day: 28, content: '🌙 月光水母舞，参加活动，⭐准备好秋季种子（蔓越莓！）和资金' },
    ],
  },
  fall: {
    name: '🍂 秋季 — 丰收季节',
    days: [
      { day: 1, content: '⭐ 种蔓越莓！去杂货店买够蔓越莓种子全部种下' },
      { day: 2, content: '🎂 潘妮生日，送绿宝石或虞美人' },
      { day: 3, content: '日常农活，采矿或钓鱼' },
      { day: 4, content: '继续日常' },
      { day: 5, content: '🎂 艾利欧特生日，送蟹黄糕或石榴' },
      { day: 6, content: '采矿，修理巴士站收集包（解锁沙漠）' },
      { day: 7, content: '⭐ 蔓越莓开始收获！持续收获作物，每天都有收入' },
      { day: 8, content: '🫐 黑莓季，野外灌木结黑莓(8-11日)，疯狂采集' },
      { day: 9, content: '采集黑莓，继续日常' },
      { day: 10, content: '黑莓日，日常' },
      { day: 11, content: '🎂 乔迪生日，送巧克力蛋糕' },
      { day: 12, content: '日常农活，如果有温室开始种上古水果' },
      { day: 13, content: '🎂 阿比盖尔生日，送紫水晶' },
      { day: 14, content: '日常农活' },
      { day: 15, content: '🎂 桑迪生日，去沙漠送桑迪花顺便买杨桃种子' },
      { day: 16, content: '🎪 星露谷展览会，带9个高品质农产品参展，赢星币换星之果实' },
      { day: 17, content: '日常，继续酿酒' },
      { day: 18, content: '🎂 玛妮生日，送玛妮钻石或粉红蛋糕' },
      { day: 19, content: '日常' },
      { day: 20, content: '日常，注意蔓越莓持续收获' },
      { day: 21, content: '🎂 罗宾生日，送山羊奶酪或桃子' },
      { day: 22, content: '日常' },
      { day: 23, content: '日常' },
      { day: 24, content: '🎂 乔治生日，送韭葱或炒蘑菇' },
      { day: 25, content: '⭐ 清仓秋季作物，准备过冬' },
      { day: 26, content: '清理枯萎作物，翻地（冬天不长作物但可以提前翻）' },
      { day: 27, content: '👻 万灵节，参加活动，迷宫走到终点赢金南瓜' },
      { day: 28, content: '⭐ 秋季最后一天！确认卖掉所有作物，准备冬季工具升级计划' },
    ],
  },
  winter: {
    name: '❄️ 冬季 — 休整提升',
    days: [
      { day: 1, content: '🎂 科罗布斯生日，送虚空蛋/野山葵（下水道），升级锄头+水壶' },
      { day: 2, content: '⭐ 全力冲骷髅洞穴获取铱矿，做铱金洒水器' },
      { day: 3, content: '🎂 莱纳斯生日，送椰子或山药，骷髅洞穴继续' },
      { day: 4, content: '采矿/钓鱼' },
      { day: 5, content: '挖矿+升级工具（斧头优先，方便砍硬木）' },
      { day: 6, content: '骷髅洞穴深挖' },
      { day: 7, content: '🎂 卡洛琳生日，送夏季亮片或鱼肉卷' },
      { day: 8, content: '🎣 冰雪节，参加冰雕钓鱼比赛' },
      { day: 9, content: '⭐ 造冬季野种（采集7级），种下去赚采集经验' },
      { day: 10, content: '🎂 塞巴斯蒂安生日，送虚空精华或生鱼片' },
      { day: 11, content: '骷髅洞穴+工具升级' },
      { day: 12, content: '日常（采矿/钓鱼/养动物）' },
      { day: 13, content: '继续骷髅洞穴' },
      { day: 14, content: '🎂 哈维生日，送咖啡或泡菜' },
      { day: 15, content: '🎪 夜市开始！海滩坐潜水艇钓稀有鱼，买珍奇种子(15-17日)' },
      { day: 16, content: '夜市第二天，继续钓鱼+购物' },
      { day: 17, content: '🎂 法师生日，送虚空精华/太阳精华，夜市最后一天' },
      { day: 18, content: '收冬季野种作物，继续骷髅洞穴' },
      { day: 19, content: '日常' },
      { day: 20, content: '🎂 艾芙琳生日，送甜菜或郁金香' },
      { day: 21, content: '采矿+钓鱼+养动物' },
      { day: 22, content: '日常' },
      { day: 23, content: '🎂 莉亚生日，送沙拉或山羊奶酪' },
      { day: 24, content: '日常' },
      { day: 25, content: '🎄 冬日星盛宴，参加盛宴，交换秘密圣诞礼物' },
      { day: 26, content: '🎂 克林特生日，送紫水晶或绿宝石' },
      { day: 27, content: '日常，工具应该升满了' },
      { day: 28, content: '⭐ 冬季最后一天！准备好春季种子（草莓！），所有工具升满，明年起飞' },
    ],
  },
}

export default function Schedule() {
  return (
    <div className="animate-fadeIn">
      <PageHeader icon="📆" title="日程指南" description="按季节逐日推荐新手行动清单" />

      {Object.values(scheduleData).map((season, si) => (
        <div key={si} className="mb-8">
          <h2 className="text-xl font-bold mb-4 text-farm-text dark:text-dark-text">{season.name}</h2>
          <div className="space-y-1">
            {season.days.map((d, di) => (
              <div key={di} className="flex gap-3 items-start py-2 border-b border-farm-border/50 dark:border-dark-border/50 text-sm">
                <span className="font-bold w-10 text-farm-green dark:text-dark-green flex-shrink-0">{d.day}日</span>
                <span className="flex-1 text-farm-text dark:text-dark-text">{d.content}</span>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 card-shadow">
        <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/20 border-l-4 border-farm-green dark:border-dark-green">
          <strong className="text-farm-green dark:text-dark-green">💡 日程使用Tips：</strong>
          <ul className="mt-2 ml-4 space-y-1 text-sm text-farm-text dark:text-dark-text">
            <li>⭐标记为必须做的事项，优先级最高</li>
            <li>每天早上看电视：天气预报(安排浇水)+算命(幸运日下矿)+食谱(学新菜)</li>
            <li>每天至少和遇到的NPC对话一次（+20好感）</li>
            <li>能量用完去温泉（夏3日后解锁）免费恢复</li>
            <li>第二年+：已熟悉流程后，按自己节奏灵活调整</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
