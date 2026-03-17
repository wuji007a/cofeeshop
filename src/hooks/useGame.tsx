'use client';

import { createContext, useContext, useReducer, useCallback, useEffect } from 'react';
import { GameState, Customer, CustomerOrder, GameTime } from '@/types/game';
import { COFFEES } from '@/data/coffees';
import { FLAVORS } from '@/data/flavors';

// 初始状态
const initialState: GameState = {
  gold: 1000,
  totalEarnings: 0,
  level: 1,
  experience: 0,
  experienceToNextLevel: 100,
  upgrades: {},
  customers: [],
  maxCustomers: 3,
  gameTime: {
    day: 1,
    hour: 7,
    minute: 0,
    phase: 'normal'
  },
  isPaused: false,
  unlockedCoffees: ['espresso', 'americano', 'latte', 'hotcocoa'],
  unlockedFlavors: ['vanilla', 'caramel'],
  dailyStats: {
    customersServed: 0,
    earnings: 0,
    avgRating: 0
  }
};

// Action类型
type GameAction =
  | { type: 'TICK' }
  | { type: 'ADD_CUSTOMER'; customer: Customer }
  | { type: 'REMOVE_CUSTOMER'; customerId: string }
  | { type: 'SERVE_CUSTOMER'; customerId: string; score: number }
  | { type: 'UPGRADE'; upgradeId: string; cost: number }
  | { type: 'ADD_EXPERIENCE'; amount: number }
  | { type: 'END_DAY' }
  | { type: 'TOGGLE_PAUSE' }
  | { type: 'LOAD_GAME'; state: GameState };

// Reducer
function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'TICK':
      return handleTick(state);
    case 'ADD_CUSTOMER':
      if (state.customers.length >= state.maxCustomers) return state;
      return { ...state, customers: [...state.customers, action.customer] };
    case 'REMOVE_CUSTOMER':
      return { ...state, customers: state.customers.filter(c => c.id !== action.customerId) };
    case 'SERVE_CUSTOMER':
      return handleServeCustomer(state, action.customerId, action.score);
    case 'UPGRADE':
      return {
        ...state,
        gold: state.gold - action.cost,
        upgrades: {
          ...state.upgrades,
          [action.upgradeId]: (state.upgrades[action.upgradeId] || 0) + 1
        }
      };
    case 'ADD_EXPERIENCE':
      return handleAddExperience(state, action.amount);
    case 'END_DAY':
      return handleEndDay(state);
    case 'TOGGLE_PAUSE':
      return { ...state, isPaused: !state.isPaused };
    case 'LOAD_GAME':
      return action.state;
    default:
      return state;
  }
}

// 处理时间流逝
function handleTick(state: GameState): GameState {
  if (state.isPaused) return state;
  
  const newMinute = state.gameTime.minute + 1;
  const newHour = newMinute >= 60 ? state.gameTime.hour + 1 : state.gameTime.hour;
  const adjustedMinute = newMinute % 60;
  
  // 确定时段
  let phase: GameTime['phase'] = 'normal';
  if (newHour >= 7 && newHour < 9) phase = 'morning_rush';
  else if (newHour >= 12 && newHour < 14) phase = 'lunch_rush';
  else if (newHour >= 15 && newHour < 17) phase = 'afternoon_tea';
  else if (newHour >= 20) phase = 'closed';
  
  // 更新顾客耐心
  const updatedCustomers = state.customers.map(customer => ({
    ...customer,
    patience: Math.max(0, customer.patience - 0.5)
  })).filter(c => c.patience > 0); // 耐心耗尽的顾客离开
  
  return {
    ...state,
    gameTime: {
      ...state.gameTime,
      minute: adjustedMinute,
      hour: newHour % 24,
      phase
    },
    customers: updatedCustomers
  };
}

// 处理服务顾客
function handleServeCustomer(state: GameState, customerId: string, score: number): GameState {
  const customer = state.customers.find(c => c.id === customerId);
  if (!customer) return state;
  
  // 计算收入
  const coffee = COFFEES.find(c => c.id === customer.order.coffeeId);
  if (!coffee) return state;
  
  let price = coffee.basePrice;
  
  // 尺寸加价
  if (customer.order.size === 'large') price += 8;
  else if (customer.order.size === 'medium') price += 4;
  
  // 香料加价
  const flavorExtra = customer.order.flavors.reduce((sum, flavorId) => {
    const flavor = FLAVORS.find(f => f.id === flavorId);
    return sum + (flavor?.extraPrice || 0);
  }, 0);
  price += flavorExtra;
  
  // 评分加成
  const scoreMultiplier = 0.5 + (score / 100) * 0.5; // 50%-100%
  
  // 小费
  const tip = Math.floor(price * customer.tipMultiplier * scoreMultiplier * 0.2);
  
  const totalEarning = Math.floor((price + tip) * scoreMultiplier);
  
  // 经验
  const experienceGain = 10 + Math.floor(score / 10);
  
  return {
    ...state,
    gold: state.gold + totalEarning,
    totalEarnings: state.totalEarnings + totalEarning,
    experience: state.experience + experienceGain,
    customers: state.customers.filter(c => c.id !== customerId),
    dailyStats: {
      ...state.dailyStats,
      customersServed: state.dailyStats.customersServed + 1,
      earnings: state.dailyStats.earnings + totalEarning
    }
  };
}

// 处理增加经验
function handleAddExperience(state: GameState, amount: number): GameState {
  const newExp = state.experience + amount;
  if (newExp >= state.experienceToNextLevel) {
    // 升级
    const newLevel = state.level + 1;
    const unlockedCoffees = COFFEES
      .filter(c => c.unlockLevel === newLevel)
      .map(c => c.id);
    const unlockedFlavors = FLAVORS
      .filter(f => f.unlockLevel === newLevel)
      .map(f => f.id);
    
    return {
      ...state,
      level: newLevel,
      experience: newExp - state.experienceToNextLevel,
      experienceToNextLevel: Math.floor(state.experienceToNextLevel * 1.5),
      unlockedCoffees: [...state.unlockedCoffees, ...unlockedCoffees],
      unlockedFlavors: [...state.unlockedFlavors, ...unlockedFlavors]
    };
  }
  return { ...state, experience: newExp };
}

// 处理结束一天
function handleEndDay(state: GameState): GameState {
  return {
    ...state,
    gameTime: {
      ...state.gameTime,
      day: state.gameTime.day + 1,
      hour: 7,
      minute: 0,
      phase: 'normal'
    },
    dailyStats: {
      customersServed: 0,
      earnings: 0,
      avgRating: 0
    }
  };
}

// Context
const GameContext = createContext<{
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  addCustomer: () => void;
  serveCustomer: (customerId: string, order: CustomerOrder, score: number) => void;
  purchaseUpgrade: (upgradeId: string, cost: number) => void;
  togglePause: () => void;
  saveGame: () => void;
  loadGame: () => void;
} | null>(null);

// Provider
export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  
  // 时间流逝
  useEffect(() => {
    const interval = setInterval(() => {
      dispatch({ type: 'TICK' });
    }, 1000); // 每秒更新
    return () => clearInterval(interval);
  }, []);
  
  // 自动生成顾客
  useEffect(() => {
    if (state.isPaused || state.gameTime.phase === 'closed') return;
    
    const spawnInterval = setInterval(() => {
      const spawnChance = getSpawnChance(state.gameTime.phase);
      if (Math.random() < spawnChance && state.customers.length < state.maxCustomers) {
        dispatch({ type: 'ADD_CUSTOMER', customer: generateCustomer(state) });
      }
    }, 3000);
    
    return () => clearInterval(spawnInterval);
  }, [state.isPaused, state.gameTime.phase, state.customers.length, state.maxCustomers, state.unlockedCoffees, state.unlockedFlavors]);
  
  // 保存游戏
  const saveGame = useCallback(() => {
    localStorage.setItem('cofeeshop_save', JSON.stringify(state));
  }, [state]);
  
  // 加载游戏
  const loadGame = useCallback(() => {
    const saved = localStorage.getItem('cofeeshop_save');
    if (saved) {
      dispatch({ type: 'LOAD_GAME', state: JSON.parse(saved) });
    }
  }, []);
  
  // 添加顾客
  const addCustomer = useCallback(() => {
    if (state.customers.length < state.maxCustomers) {
      dispatch({ type: 'ADD_CUSTOMER', customer: generateCustomer(state) });
    }
  }, [state]);
  
  // 服务顾客
  const serveCustomer = useCallback((customerId: string, order: CustomerOrder, score: number) => {
    const customer = state.customers.find(c => c.id === customerId);
    if (customer) {
      dispatch({ type: 'SERVE_CUSTOMER', customerId, score });
    }
  }, [state.customers]);
  
  // 购买升级
  const purchaseUpgrade = useCallback((upgradeId: string, cost: number) => {
    if (state.gold >= cost) {
      dispatch({ type: 'UPGRADE', upgradeId, cost });
    }
  }, [state.gold]);
  
  // 暂停切换
  const togglePause = useCallback(() => {
    dispatch({ type: 'TOGGLE_PAUSE' });
  }, []);
  
  return (
    <GameContext.Provider value={{
      state,
      dispatch,
      addCustomer,
      serveCustomer,
      purchaseUpgrade,
      togglePause,
      saveGame,
      loadGame
    }}>
      {children}
    </GameContext.Provider>
  );
}

// Hook
export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider');
  }
  return context;
}

// 生成顾客
function generateCustomer(state: GameState): Customer {
  const coffeeId = state.unlockedCoffees[Math.floor(Math.random() * state.unlockedCoffees.length)];
  const numFlavors = Math.floor(Math.random() * 3); // 0-2种香料
  const flavors: string[] = [];
  for (let i = 0; i < numFlavors; i++) {
    const flavorId = state.unlockedFlavors[Math.floor(Math.random() * state.unlockedFlavors.length)];
    if (!flavors.includes(flavorId)) {
      flavors.push(flavorId);
    }
  }
  
  return {
    id: `customer_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    order: {
      coffeeId,
      size: (['small', 'medium', 'large'] as const)[Math.floor(Math.random() * 3)],
      sugar: (['normal', 'less', 'half', 'none'] as const)[Math.floor(Math.random() * 4)],
      ice: (['normal', 'less', 'none', 'more'] as const)[Math.floor(Math.random() * 4)],
      flavors
    },
    patience: 100,
    maxPatience: 100,
    tipMultiplier: 1 + Math.random() * 0.5,
    status: 'ordering'
  };
}

// 获取顾客生成概率
function getSpawnChance(phase: GameTime['phase']): number {
  switch (phase) {
    case 'morning_rush':
    case 'lunch_rush':
      return 0.7;
    case 'afternoon_tea':
      return 0.5;
    default:
      return 0.3;
  }
}
