'use client';

import { useState, useEffect, useCallback } from 'react';
import { CustomerOrder } from '@/types/game';
import { COFFEES } from '@/data/coffees';
import { FLAVORS } from '@/data/flavors';
import { useGame } from '@/hooks/useGame';

interface BrewingPanelProps {
  selectedCustomerId: string | null;
  onComplete: (score: number) => void;
  onClose: () => void;
}

export default function BrewingPanel({ selectedCustomerId, onComplete, onClose }: BrewingPanelProps) {
  const { state } = useGame();
  const [step, setStep] = useState<'select' | 'customize' | 'brew' | 'result'>('select');
  const [selectedCoffee, setSelectedCoffee] = useState<string | null>(null);
  const [order, setOrder] = useState<Partial<CustomerOrder>>({
    size: 'medium',
    sugar: 'normal',
    ice: 'normal',
    flavors: []
  });
  const [brewProgress, setBrewProgress] = useState(0);
  const [brewScore, setBrewScore] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [holdTime, setHoldTime] = useState(0);
  
  const customer = state.customers.find(c => c.id === selectedCustomerId);
  
  // 重置状态
  useEffect(() => {
    if (selectedCustomerId) {
      setStep('select');
      setSelectedCoffee(null);
      setOrder({
        size: 'medium',
        sugar: 'normal',
        ice: 'normal',
        flavors: []
      });
      setBrewProgress(0);
      setBrewScore(0);
    }
  }, [selectedCustomerId]);
  
  // 制作进度
  useEffect(() => {
    if (step === 'brew') {
      const interval = setInterval(() => {
        setBrewProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setStep('result');
            return 100;
          }
          return prev + 5;
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [step]);
  
  // 按住磨豆
  useEffect(() => {
    if (step === 'brew' && isHolding) {
      const interval = setInterval(() => {
        setHoldTime(prev => prev + 0.1);
      }, 100);
      return () => clearInterval(interval);
    }
  }, [step, isHolding]);
  
  const handleSelectCoffee = (coffeeId: string) => {
    setSelectedCoffee(coffeeId);
    setStep('customize');
  };
  
  const handleToggleFlavor = (flavorId: string) => {
    setOrder(prev => ({
      ...prev,
      flavors: prev.flavors?.includes(flavorId)
        ? prev.flavors.filter(f => f !== flavorId)
        : [...(prev.flavors || []), flavorId]
    }));
  };
  
  const handleStartBrew = () => {
    setStep('brew');
    setHoldTime(0);
  };
  
  const handleMouseDown = () => setIsHolding(true);
  const handleMouseUp = () => {
    setIsHolding(false);
    // 计算分数：最佳时间 2.0-2.5秒
    const score = calculateScore(holdTime);
    setBrewScore(score);
  };
  
  const calculateScore = (time: number): number => {
    // 最佳时间窗口 2.0-2.5秒
    if (time >= 2.0 && time <= 2.5) return 100;
    if (time < 2.0) return Math.max(0, Math.floor(time / 2.0 * 100));
    return Math.max(0, Math.floor((1 - (time - 2.5) / 1.5) * 100));
  };
  
  const handleComplete = () => {
    onComplete(brewScore);
  };
  
  if (!selectedCustomerId || !customer) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-6 text-center text-gray-400">
        选择一位顾客开始制作
      </div>
    );
  }
  
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      {/* 顾客订单提示 */}
      <div className="mb-4 p-3 bg-amber-50 rounded-lg">
        <div className="text-sm text-amber-800 font-medium mb-1">顾客需求：</div>
        <div className="text-sm text-amber-700">
          {COFFEES.find(c => c.id === customer.order.coffeeId)?.name} / 
          {customer.order.size === 'small' ? '小杯' : customer.order.size === 'large' ? '大杯' : '中杯'} /
          {customer.order.flavors.length > 0 && ` +${customer.order.flavors.map(f => FLAVORS.find(fl => fl.id === f)?.name).join('、')}`}
        </div>
      </div>
      
      {/* 步骤1: 选择咖啡 */}
      {step === 'select' && (
        <div>
          <h3 className="font-medium text-gray-800 mb-3">选择咖啡</h3>
          <div className="grid grid-cols-2 gap-2">
            {state.unlockedCoffees.map(coffeeId => {
              const coffee = COFFEES.find(c => c.id === coffeeId);
              return (
                <button
                  key={coffeeId}
                  onClick={() => handleSelectCoffee(coffeeId)}
                  className="p-3 border rounded-lg text-left hover:border-amber-400 hover:bg-amber-50 transition"
                >
                  <div className="font-medium">{coffee?.name}</div>
                  <div className="text-xs text-gray-500">¥{coffee?.basePrice}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}
      
      {/* 步骤2: 定制 */}
      {step === 'customize' && selectedCoffee && (
        <div className="space-y-4">
          <h3 className="font-medium text-gray-800">定制咖啡</h3>
          
          {/* 尺寸 */}
          <div>
            <div className="text-sm text-gray-600 mb-2">尺寸</div>
            <div className="flex gap-2">
              {(['small', 'medium', 'large'] as const).map(size => (
                <button
                  key={size}
                  onClick={() => setOrder(prev => ({ ...prev, size }))}
                  className={`px-4 py-2 rounded-lg border ${
                    order.size === size 
                      ? 'bg-amber-500 text-white border-amber-500' 
                      : 'border-gray-300 hover:border-amber-400'
                  }`}
                >
                  {size === 'small' ? '小杯' : size === 'large' ? '大杯' : '中杯'}
                </button>
              ))}
            </div>
          </div>
          
          {/* 糖度 */}
          <div>
            <div className="text-sm text-gray-600 mb-2">糖度</div>
            <div className="flex gap-2 flex-wrap">
              {(['normal', 'less', 'half', 'none'] as const).map(sugar => (
                <button
                  key={sugar}
                  onClick={() => setOrder(prev => ({ ...prev, sugar }))}
                  className={`px-3 py-1 rounded-lg border text-sm ${
                    order.sugar === sugar 
                      ? 'bg-amber-500 text-white border-amber-500' 
                      : 'border-gray-300 hover:border-amber-400'
                  }`}
                >
                  {sugar === 'normal' ? '正常' : sugar === 'less' ? '少糖' : sugar === 'half' ? '半糖' : '无糖'}
                </button>
              ))}
            </div>
          </div>
          
          {/* 冰量 */}
          <div>
            <div className="text-sm text-gray-600 mb-2">冰量</div>
            <div className="flex gap-2 flex-wrap">
              {(['normal', 'less', 'none', 'more'] as const).map(ice => (
                <button
                  key={ice}
                  onClick={() => setOrder(prev => ({ ...prev, ice }))}
                  className={`px-3 py-1 rounded-lg border text-sm ${
                    order.ice === ice 
                      ? 'bg-amber-500 text-white border-amber-500' 
                      : 'border-gray-300 hover:border-amber-400'
                  }`}
                >
                  {ice === 'normal' ? '正常' : ice === 'less' ? '少冰' : ice === 'none' ? '去冰' : '多冰'}
                </button>
              ))}
            </div>
          </div>
          
          {/* 香料 */}
          <div>
            <div className="text-sm text-gray-600 mb-2">添加香料</div>
            <div className="flex gap-2 flex-wrap">
              {state.unlockedFlavors.map(flavorId => {
                const flavor = FLAVORS.find(f => f.id === flavorId);
                const isSelected = order.flavors?.includes(flavorId);
                return (
                  <button
                    key={flavorId}
                    onClick={() => handleToggleFlavor(flavorId)}
                    className={`px-3 py-1 rounded-lg border text-sm ${
                      isSelected 
                        ? 'bg-purple-500 text-white border-purple-500' 
                        : 'border-gray-300 hover:border-purple-400'
                    }`}
                  >
                    {flavor?.name} +¥{flavor?.extraPrice}
                  </button>
                );
              })}
            </div>
          </div>
          
          <button
            onClick={handleStartBrew}
            className="w-full py-3 bg-amber-500 text-white rounded-lg font-medium hover:bg-amber-600 transition"
          >
            开始制作
          </button>
        </div>
      )}
      
      {/* 步骤3: 制作 */}
      {step === 'brew' && (
        <div className="text-center space-y-6">
          <h3 className="font-medium text-gray-800">制作中...</h3>
          
          {/* 进度条 */}
          <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-amber-500 transition-all"
              style={{ width: `${brewProgress}%` }}
            />
          </div>
          
          {/* 磨豆迷你游戏 */}
          <div className="space-y-3">
            <div className="text-sm text-gray-600">按住按钮磨豆（最佳时间 2.0-2.5 秒）</div>
            <div className="text-2xl font-bold text-amber-600">{holdTime.toFixed(1)}s</div>
            <button
              onMouseDown={handleMouseDown}
              onMouseUp={handleMouseUp}
              onTouchStart={handleMouseDown}
              onTouchEnd={handleMouseUp}
              className={`w-32 h-32 rounded-full font-medium transition ${
                isHolding 
                  ? 'bg-amber-600 text-white scale-95' 
                  : 'bg-amber-500 text-white'
              }`}
            >
              {isHolding ? '磨豆中...' : '按住磨豆'}
            </button>
          </div>
        </div>
      )}
      
      {/* 步骤4: 完成 */}
      {step === 'result' && (
        <div className="text-center space-y-4">
          <div className="text-5xl">
            {brewScore >= 90 ? '⭐' : brewScore >= 70 ? '✨' : '☕'}
          </div>
          <div className="text-2xl font-bold text-amber-600">
            {brewScore >= 90 ? '完美！' : brewScore >= 70 ? '不错！' : '完成了'}
          </div>
          <div className="text-lg">评分: {brewScore}分</div>
          <button
            onClick={handleComplete}
            className="w-full py-3 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition"
          >
            完成
          </button>
        </div>
      )}
      
      {/* 关闭按钮 */}
      {step !== 'result' && (
        <button
          onClick={onClose}
          className="mt-4 w-full py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50"
        >
          取消
        </button>
      )}
    </div>
  );
}
