// 游戏类型定义

// 顾客订单
export interface CustomerOrder {
  coffeeId: string;
  size: 'small' | 'medium' | 'large';
  sugar: 'normal' | 'less' | 'half' | 'none';
  ice: 'normal' | 'less' | 'none' | 'more';
  flavors: string[];
}

// 顾客
export interface Customer {
  id: string;
  order: CustomerOrder;
  patience: number; // 0-100
  maxPatience: number;
  tipMultiplier: number; // 小费倍率 1.0-2.0
  status: 'waiting' | 'ordering' | 'served';
}

// 升级状态
export interface UpgradeState {
  [key: string]: number; // upgradeId -> level
}

// 游戏时间
export interface GameTime {
  day: number;
  hour: number;
  minute: number;
  phase: 'morning_rush' | 'lunch_rush' | 'afternoon_tea' | 'normal' | 'closed';
}

// 游戏状态
export interface GameState {
  // 经济
  gold: number;
  totalEarnings: number;
  
  // 等级
  level: number;
  experience: number;
  experienceToNextLevel: number;
  
  // 升级
  upgrades: UpgradeState;
  
  // 顾客
  customers: Customer[];
  maxCustomers: number;
  
  // 时间
  gameTime: GameTime;
  isPaused: boolean;
  
  // 解锁
  unlockedCoffees: string[];
  unlockedFlavors: string[];
  
  // 当日统计
  dailyStats: {
    customersServed: number;
    earnings: number;
    avgRating: number;
  };
}

// 制作状态
export interface BrewingState {
  isBrewing: boolean;
  currentStep: 'select' | 'grind' | 'extract' | 'done';
  order: CustomerOrder | null;
  customerId: string | null;
  progress: number;
  score: number;
}

// UI状态
export interface UIState {
  currentPage: 'game' | 'upgrades' | 'recipes' | 'settings';
  selectedCustomer: string | null;
  showDayEnd: boolean;
}
