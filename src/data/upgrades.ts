// 升级数据配置
export interface Upgrade {
  id: string;
  name: string;
  description: string;
  maxLevel: number;
  baseCost: number;
  costMultiplier: number;
  effect: {
    type: 'speed' | 'price' | 'capacity';
    valuePerLevel: number;
  };
}

export const UPGRADES: Upgrade[] = [
  {
    id: 'coffee_machine',
    name: '咖啡机升级',
    description: '提升制作速度',
    maxLevel: 10,
    baseCost: 500,
    costMultiplier: 1.5,
    effect: {
      type: 'speed',
      valuePerLevel: 10 // 每级+10%速度
    }
  },
  {
    id: 'coffee_beans',
    name: '咖啡豆品质',
    description: '提升基础售价',
    maxLevel: 10,
    baseCost: 800,
    costMultiplier: 1.6,
    effect: {
      type: 'price',
      valuePerLevel: 5 // 每级+5%售价
    }
  },
  {
    id: 'seats',
    name: '座位数量',
    description: '增加同时服务的顾客数',
    maxLevel: 5,
    baseCost: 1000,
    costMultiplier: 2,
    effect: {
      type: 'capacity',
      valuePerLevel: 1 // 每级+1座位
    }
  }
];
