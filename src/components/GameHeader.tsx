'use client';

import { useGame } from '@/hooks/useGame';
import { COFFEES } from '@/data/coffees';

export default function GameHeader() {
  const { state } = useGame();
  
  const formatTime = () => {
    const { hour, minute } = state.gameTime;
    return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
  };
  
  const getPhaseLabel = () => {
    switch (state.gameTime.phase) {
      case 'morning_rush': return '🌅 早高峰';
      case 'lunch_rush': return '☀️ 午高峰';
      case 'afternoon_tea': return '🍵 下午茶';
      case 'closed': return '🌙 已打烊';
      default: return '☕ 营业中';
    }
  };
  
  return (
    <header className="bg-amber-800 text-white p-4 shadow-lg">
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-6">
          <h1 className="text-xl font-bold">☕ 咖啡小店</h1>
          <div className="text-sm opacity-90">
            第 {state.gameTime.day} 天 | {formatTime()} | {getPhaseLabel()}
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="text-right">
            <div className="text-amber-200 text-xs">金币</div>
            <div className="font-bold text-lg">¥{state.gold}</div>
          </div>
          
          <div className="text-right">
            <div className="text-amber-200 text-xs">等级</div>
            <div className="font-bold">Lv.{state.level}</div>
          </div>
          
          <div className="text-right">
            <div className="text-amber-200 text-xs">经验</div>
            <div className="w-24 h-2 bg-amber-900 rounded-full overflow-hidden">
              <div 
                className="h-full bg-amber-400 transition-all"
                style={{ width: `${(state.experience / state.experienceToNextLevel) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
