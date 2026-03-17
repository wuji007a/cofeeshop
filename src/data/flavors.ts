// 香料/添加物数据配置
export interface Flavor {
  id: string;
  name: string;
  extraPrice: number;
  unlockLevel: number;
}

export const FLAVORS: Flavor[] = [
  {
    id: 'vanilla',
    name: '香草糖浆',
    extraPrice: 5,
    unlockLevel: 1
  },
  {
    id: 'caramel',
    name: '焦糖糖浆',
    extraPrice: 5,
    unlockLevel: 1
  },
  {
    id: 'hazelnut',
    name: '榛子糖浆',
    extraPrice: 6,
    unlockLevel: 2
  },
  {
    id: 'cinnamon',
    name: '肉桂粉',
    extraPrice: 3,
    unlockLevel: 2
  },
  {
    id: 'cocoa',
    name: '可可粉',
    extraPrice: 4,
    unlockLevel: 3
  },
  {
    id: 'whip',
    name: '奶油顶',
    extraPrice: 8,
    unlockLevel: 3
  }
];
