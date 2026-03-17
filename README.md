# ☕ Coffee Shop Game

一款网页端咖啡经营模拟游戏

## 游戏特色

- 🎮 混合玩法：高峰期快速制作 + 平时经营扩张
- ☕ 多种咖啡：Espresso、拿铁、卡布奇诺、摩卡等
- 🧪 香料添加：自由组合创造专属口味
- 👥 顾客系统：个性化需求（糖度、冰量）
- 📈 升级系统：设备、原料、技能全方位成长
- 🎨 唯美治愈风格

## 技术栈

- **框架**: Next.js 15 + React 18
- **样式**: Tailwind CSS
- **部署**: Cloudflare Pages
- **存储**: LocalStorage（无需后端）

## 快速开始

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建
npm run build

# 生产模式
npm start
```

## 游戏玩法

1. **接待顾客**: 顾客会自动进店，显示他们的订单需求
2. **制作咖啡**: 点击顾客 → 选择咖啡 → 定制（糖度/冰量/香料）→ 制作
3. **赚取金币**: 完成订单获得金币和小费
4. **升级店铺**: 使用金币升级设备，提升效率
5. **解锁内容**: 等级提升解锁更多咖啡和香料

## 项目结构

```
src/
├── app/                    # Next.js 页面
├── components/             # React 组件
│   ├── GameBoard.tsx       # 游戏主界面
│   ├── GameHeader.tsx      # 顶部状态栏
│   ├── CustomerCard.tsx    # 顾客卡片
│   ├── BrewingPanel.tsx    # 制作面板
│   └── UpgradePanel.tsx    # 升级面板
├── data/                   # 游戏数据配置
│   ├── coffees.ts          # 咖啡配置
│   ├── flavors.ts          # 香料配置
│   └── upgrades.ts         # 升级配置
├── hooks/                  # React Hooks
│   └── useGame.ts          # 游戏状态管理
└── types/                  # TypeScript 类型
    └── game.ts
```

## 文档

- [游戏设计文档](docs/GAME_DESIGN.md)
- [MVP需求文档](docs/MVP_REQUIREMENTS.md)

## License

MIT
