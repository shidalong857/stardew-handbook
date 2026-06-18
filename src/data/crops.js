export const crops = {
  spring: [
    { name: '防风草', emoji: '🥕', seedPrice: 10, growth: 4, sellPrice: 35, dailyProfit: 6.25, regrow: false },
    { name: '土豆', emoji: '🥔', seedPrice: 50, growth: 6, sellPrice: 80, dailyProfit: 5.0, regrow: false, note: '有几率多收' },
    { name: '甘蓝菜', emoji: '🥬', seedPrice: 70, growth: 6, sellPrice: 110, dailyProfit: 6.7, regrow: false },
    { name: '花椰菜', emoji: '🥦', seedPrice: 80, growth: 12, sellPrice: 175, dailyProfit: 7.9, regrow: false, note: '可能变巨大' },
    { name: '草莓', emoji: '🍓', seedPrice: 100, growth: 8, regrowDays: 4, sellPrice: 120, dailyProfit: 20.8, regrow: true, note: '复活节购买' },
    { name: '咖啡豆', emoji: '☕', seedPrice: 2500, growth: 10, regrowDays: 2, sellPrice: 15, dailyProfit: 7.5, regrow: true, note: '春夏持续产' },
  ],
  summer: [
    { name: '蓝莓', emoji: '🫐', seedPrice: 80, growth: 13, regrowDays: 4, sellPrice: 50, dailyProfit: 20.8, regrow: true, note: '一次结3颗' },
    { name: '甜瓜', emoji: '🍈', seedPrice: 80, growth: 12, sellPrice: 250, dailyProfit: 14.2, regrow: false, note: '可能变巨大' },
    { name: '辣椒', emoji: '🌶️', seedPrice: 40, growth: 5, regrowDays: 3, sellPrice: 40, dailyProfit: 10.8, regrow: true },
    { name: '杨桃', emoji: '⭐', seedPrice: 400, growth: 13, sellPrice: 750, dailyProfit: 26.9, regrow: false, note: '沙漠商店购买' },
    { name: '玉米', emoji: '🌽', seedPrice: 150, growth: 14, regrowDays: 4, sellPrice: 50, dailyProfit: 8.9, regrow: true, note: '夏秋持续产' },
    { name: '啤酒花', emoji: '🍺', seedPrice: 60, growth: 11, regrowDays: 1, sellPrice: 12, dailyProfit: 6.0, regrow: true, note: '棚架作物' },
  ],
  fall: [
    { name: '蔓越莓', emoji: '🫐', seedPrice: 240, growth: 7, regrowDays: 5, sellPrice: 75, dailyProfit: 18.9, regrow: true, note: '一次结2颗' },
    { name: '南瓜', emoji: '🎃', seedPrice: 100, growth: 13, sellPrice: 320, dailyProfit: 16.9, regrow: false, note: '可能变巨大' },
    { name: '葡萄', emoji: '🍇', seedPrice: 60, growth: 10, regrowDays: 3, sellPrice: 80, dailyProfit: 16.8, regrow: true, note: '棚架作物' },
    { name: '山药', emoji: '🥔', seedPrice: 150, growth: 10, sellPrice: 160, dailyProfit: 1.0, regrow: false },
    { name: '茄子', emoji: '🍆', seedPrice: 20, growth: 5, regrowDays: 3, sellPrice: 60, dailyProfit: 13.3, regrow: true },
    { name: '菊苣', emoji: '🥗', seedPrice: 30, growth: 5, sellPrice: 90, dailyProfit: 12.0, regrow: false },
  ],
  greenhouse: [
    { name: '上古水果', emoji: '🍎', seedPrice: 0, growth: 28, regrowDays: 7, sellPrice: 550, dailyProfit: 78.6, regrow: true, note: '种子需通过上古种子获取' },
    { name: '杨桃', emoji: '⭐', seedPrice: 400, growth: 13, sellPrice: 750, dailyProfit: 26.9, regrow: false, note: '沙漠商店购买种子' },
  ],
}
