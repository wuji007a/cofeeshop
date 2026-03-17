'use client';

import { useGame } from '@/hooks/useGame';
import { UPGRADES } from '@/data/upgrades';

interface UpgradePanelProps {
  onClose: () => void;
}

export default function UpgradePanel({ onClose }: UpgradePanelProps) {
  const { state, purchaseUpgrade } = useGame();
  
  const getUpgradeCost = (upgradeId: string, currentLevel: number) => {
    const upgrade = UPGRADES.find(u => u.id === upgradeId);
    if (!upgrade) return 0;
    return Math.floor(upgrade.baseCost * Math.pow(upgrade.costMultiplier, currentLevel));
  };
  
  const handlePurchase = (upgradeId: string) => {
    const currentLevel = state.upgrades[upgradeId] || 0;
    const cost = getUpgradeCost(upgradeId, currentLevel);
    if (state.gold >= cost) {
      purchaseUpgrade(upgradeId, cost);
    }
  };
  
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">🏪 升级店铺</h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>
      </div>
      
      <div className="text-right mb-4 text-amber-600 font-bold">
        金币: ¥{state.gold}
      </div>
      
      <div className="space-y-4">
        {UPGRADES.map(upgrade => {
          const currentLevel = state.upgrades[upgrade.id] || 0;
          const cost = getUpgradeCost(upgrade.id, currentLevel);
          const canAfford = state.gold >= cost;
          const isMaxed = currentLevel >= upgrade.maxLevel;
          
          return (
            <div 
              key={upgrade.id}
              className="p-4 border rounded-xl"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-medium text-gray-800">{upgrade.name}</h3>
                  <p className="text-sm text-gray-500">{upgrade.description}</p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500">
                    Lv.{currentLevel} / {upgrade.maxLevel}
                  </div>
                  <div className="text-xs text-green-600">
                    +{upgrade.effect.valuePerLevel * currentLevel}%
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-3">
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mr-4">
                  <div 
                    className="h-full bg-amber-500"
                    style={{ width: `${(currentLevel / upgrade.maxLevel) * 100}%` }}
                  />
                </div>
                
                {!isMaxed ? (
                  <button
                    onClick={() => handlePurchase(upgrade.id)}
                    disabled={!canAfford}
                    className={`px-4 py-2 rounded-lg text-sm font-medium ${
                      canAfford 
                        ? 'bg-amber-500 text-white hover:bg-amber-600' 
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    ¥{cost}
                  </button>
                ) : (
                  <span className="text-green-500 text-sm font-medium">已满级</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
      
      <button
        onClick={onClose}
        className="mt-6 w-full py-3 bg-gray-100 text-gray-600 rounded-lg font-medium hover:bg-gray-200 transition"
      >
        返回
      </button>
    </div>
  );
}
