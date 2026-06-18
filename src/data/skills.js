export const skills = [
  {
    id: 'farming',
    name: '耕种',
    emoji: '🌾',
    description: '收获作物和照顾动物获得经验。每级+1锄头/喷壶熟练度。',
    level5: [
      { name: '畜牧人', effect: '畜产品价值+20%', branch: 'livestock' },
      { name: '农耕人', effect: '农作物价值+10%', branch: 'crops', recommended: true },
    ],
    level10: [
      { branch: 'livestock', name: '鸡舍大师', effect: '更快与鸡舍动物交好，孵化时间减半' },
      { branch: 'livestock', name: '牧羊人', effect: '更快与畜棚动物交好，绵羊产毛变快' },
      { branch: 'crops', name: '工匠', effect: '精工制品价值+40%(酒奶酪等)！最强赚钱职业', recommended: true },
      { branch: 'crops', name: '农业学家', effect: '所有作物生长速度+10%' },
    ],
  },
  {
    id: 'mining',
    name: '采矿',
    emoji: '⛏️',
    description: '敲碎岩石获得经验。每级+1镐熟练度。',
    level5: [
      { name: '矿工', effect: '每个金属矿脉+1块矿石', recommended: true },
      { name: '地质学家', effect: '宝石有50%几率成对出现' },
    ],
    level10: [
      { branch: 'miner', name: '铁匠', effect: '金属棒价值+50%', recommended: true },
      { branch: 'miner', name: '勘探者', effect: '找到煤的几率翻倍' },
      { branch: 'geologist', name: '宝石专家', effect: '宝石价值+30%' },
      { branch: 'geologist', name: '挖掘者', effect: '找到晶球的几率翻倍' },
    ],
  },
  {
    id: 'foraging',
    name: '采集',
    emoji: '🌿',
    description: '拾取野生物品和砍树获得经验。每级+1斧熟练度。',
    level5: [
      { name: '护林人', effect: '伐木时木材掉落+25%' },
      { name: '收集者', effect: '采摘有20%几率双倍收获', recommended: true },
    ],
    level10: [
      { branch: 'forester', name: '伐木工人', effect: '所有树有几率掉落硬木' },
      { branch: 'forester', name: '萃取者', effect: '树脂产品价值+25%' },
      { branch: 'gatherer', name: '植物学家', effect: '采集物品总是铱星品质', recommended: true },
      { branch: 'gatherer', name: '追踪者', effect: '显示当前场景可采集物品位置' },
    ],
  },
  {
    id: 'fishing',
    name: '钓鱼',
    emoji: '🎣',
    description: '成功钓鱼或用蟹笼获得经验。每级+1鱼竿熟练度。',
    level5: [
      { name: '渔夫', effect: '鱼价值+25%', recommended: true },
      { name: '捕猎者', effect: '蟹笼无需鱼饵，蟹笼产物价值+25%' },
    ],
    level10: [
      { branch: 'fisher', name: '垂钓者', effect: '鱼价值+50%(覆盖渔夫总计+50%)' },
      { branch: 'fisher', name: '海盗', effect: '钓鱼宝箱出现几率翻倍' },
      { branch: 'trapper', name: '水手', effect: '蟹笼不再产生垃圾' },
      { branch: 'trapper', name: '诱饵大师', effect: '蟹笼不再需要鱼饵' },
    ],
  },
  {
    id: 'combat',
    name: '战斗',
    emoji: '⚔️',
    description: '击杀怪物获得经验。每级+5生命值上限。',
    level5: [
      { name: '战士', effect: '攻击+10%，HP+15', recommended: true },
      { name: '侦察员', effect: '暴击几率+50%' },
    ],
    level10: [
      { branch: 'fighter', name: '野蛮人', effect: '攻击+15%(总计+25%)' },
      { branch: 'fighter', name: '防御者', effect: 'HP+25' },
      { branch: 'scout', name: '特技者', effect: '技能冷却减半' },
      { branch: 'scout', name: '亡命徒', effect: '暴击必杀' },
    ],
  },
]
