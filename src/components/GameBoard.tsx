'use client';

import { useState } from 'react';
import { useGame } from '@/hooks/useGame';
import GameHeader from './GameHeader';
import CustomerCard from './CustomerCard';
import BrewingPanel from './BrewingPanel';
import UpgradePanel from './UpgradePanel';

export default function GameBoard() {
  const { state, serveCustomer, togglePause, saveGame, loadGame } = useGame();
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<'game' | 'upgrades'>('game');
  
  const handleServeComplete = (score: number) => {
    if (selectedCustomerId) {
      const customer = state.customers.find(c => c.id === selectedCustomerId);
      if (customer) {
        serveCustomer(selectedCustomerId, customer.order, score);
      }
      setSelectedCustomerId(null);
    }
  };
  
  return (
    <div className="min-h-screen bg-amber-50">
      <GameHeader />
      
      <main className="max-w-4xl mx-auto p-4">
        {currentPage === 'game' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 左侧：顾客列表 */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-medium text-gray-800">👥 顾客 ({state.customers.length}/{state.maxCustomers})</h2>
              </div>
              
              {state.customers.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <div className="text-4xl mb-2">☕</div>
                  <div>等待顾客进店...</div>
                </div>
              ) : (
                <div className="space-y-3">
                  {state.customers.map(customer => (
                    <CustomerCard
                      key={customer.id}
                      customer={customer}
                      isSelected={selectedCustomerId === customer.id}
                      onSelect={() => setSelectedCustomerId(customer.id)}
                    />
                  ))}
                </div>
              )}
              
              {/* 底部操作栏 */}
              <div className="flex gap-2 mt-6">
                <button
                  onClick={togglePause}
                  className={`flex-1 py-2 rounded-lg font-medium ${
                    state.isPaused 
                      ? 'bg-green-500 text-white' 
                      : 'bg-amber-200 text-amber-800'
                  }`}
                >
                  {state.isPaused ? '▶ 继续' : '⏸ 暂停'}
                </button>
                <button
                  onClick={saveGame}
                  className="flex-1 py-2 bg-blue-500 text-white rounded-lg font-medium"
                >
                  💾 保存
                </button>
                <button
                  onClick={loadGame}
                  className="flex-1 py-2 bg-gray-500 text-white rounded-lg font-medium"
                >
                  📂 读取
                </button>
              </div>
              
              <button
                onClick={() => setCurrentPage('upgrades')}
                className="w-full py-3 bg-amber-500 text-white rounded-lg font-medium hover:bg-amber-600 transition"
              >
                🏪 升级店铺
              </button>
            </div>
            
            {/* 右侧：制作面板 */}
            <div>
              <BrewingPanel
                selectedCustomerId={selectedCustomerId}
                onComplete={handleServeComplete}
                onClose={() => setSelectedCustomerId(null)}
              />
            </div>
          </div>
        )}
        
        {currentPage === 'upgrades' && (
          <UpgradePanel onClose={() => setCurrentPage('game')} />
        )}
        
        {/* 当日统计 */}
        <div className="mt-6 p-4 bg-white rounded-xl shadow">
          <h3 className="font-medium text-gray-800 mb-2">📊 今日统计</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-amber-600">{state.dailyStats.customersServed}</div>
              <div className="text-sm text-gray-500">服务顾客</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">¥{state.dailyStats.earnings}</div>
              <div className="text-sm text-gray-500">今日收入</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">¥{state.totalEarnings}</div>
              <div className="text-sm text-gray-500">总收入</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
