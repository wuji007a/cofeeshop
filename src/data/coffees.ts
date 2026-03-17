// 咖啡数据配置
export interface Coffee {
  id: string;
  name: string;
  basePrice: number;
  unlockLevel: number;
  brewTime: number; // 秒
  description: string;
}

export const COFFEES: Coffee[] = [
  {
    id: 'espresso',
    name: 'Espresso',
    basePrice: 18,
    unlockLevel: 1,
    brewTime: 3,
    description: '浓缩咖啡，香醇浓郁'
  },
  {
    id: 'americano',
    name: '美式',
    basePrice: 22,
    unlockLevel: 1,
    brewTime: 4,
    description: '加水稀释的浓缩咖啡'
  },
  {
    id: 'latte',
    name: '拿铁',
    basePrice: 28,
    unlockLevel: 1,
    brewTime: 5,
    description: '浓缩咖啡+牛奶，丝滑醇厚'
  },
  {
    id: 'cappuccino',
    name: '卡布奇诺',
    basePrice: 30,
    unlockLevel: 2,
    brewTime: 5,
    description: '浓缩咖啡+奶泡，经典之选'
  },
  {
    id: 'mocha',
    name: '摩卡',
    basePrice: 32,
    unlockLevel: 2,
    brewTime: 6,
    description: '巧克力+浓缩咖啡+牛奶'
  },
  {
    id: 'macchiato',
    name: '玛奇朵',
    basePrice: 26,
    unlockLevel: 3,
    brewTime: 4,
    description: '浓缩咖啡+奶泡点缀'
  },
  {
    id: 'flatwhite',
    name: 'Flat White',
    basePrice: 30,
    unlockLevel: 3,
    brewTime: 5,
    description: '澳式白咖啡，奶泡细腻'
  },
  {
    id: 'coldbrew',
    name: '冷萃',
    basePrice: 28,
    unlockLevel: 4,
    brewTime: 3,
    description: '低温萃取，口感顺滑'
  },
  {
    id: 'icedamericano',
    name: '冰美式',
    basePrice: 24,
    unlockLevel: 2,
    brewTime: 4,
    description: '冰块+浓缩咖啡+水'
  },
  {
    id: 'hotcocoa',
    name: '热可可',
    basePrice: 20,
    unlockLevel: 1,
    brewTime: 3,
    description: '温热巧克力，甜蜜治愈'
  }
];
