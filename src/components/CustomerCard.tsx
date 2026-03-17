'use client';

import { Customer } from '@/types/game';
import { COFFEES } from '@/data/coffees';
import { FLAVORS } from '@/data/flavors';

interface CustomerCardProps {
  customer: Customer;
  onSelect: () => void;
  isSelected: boolean;
}

export default function CustomerCard({ customer, onSelect, isSelected }: CustomerCardProps) {
  const coffee = COFFEES.find(c => c.id === customer.order.coffeeId);
  
  const getSizeLabel = (size: string) => {
    switch (size) {
      case 'small': return '小杯';
      case 'medium': return '中杯';
      case 'large': return '大杯';
      default: return size;
    }
  };
  
  const getSugarLabel = (sugar: string) => {
    switch (sugar) {
      case 'normal': return '正常糖';
      case 'less': return '少糖';
      case 'half': return '半糖';
      case 'none': return '无糖';
      default: return sugar;
    }
  };
  
  const getIceLabel = (ice: string) => {
    switch (ice) {
      case 'normal': return '正常冰';
      case 'less': return '少冰';
      case 'none': return '去冰';
      case 'more': return '多冰';
      default: return ice;
    }
  };
  
  const getFlavorNames = () => {
    return customer.order.flavors.map(fId => {
      const flavor = FLAVORS.find(f => f.id === fId);
      return flavor?.name || fId;
    }).join('、');
  };
  
  const getPatienceColor = () => {
    if (customer.patience > 60) return 'bg-green-500';
    if (customer.patience > 30) return 'bg-yellow-500';
    return 'bg-red-500';
  };
  
  return (
    <div 
      onClick={onSelect}
      className={`p-4 rounded-xl cursor-pointer transition-all ${
        isSelected 
          ? 'bg-amber-100 border-2 border-amber-500 shadow-lg' 
          : 'bg-white border border-gray-200 hover:border-amber-300 hover:shadow'
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">👤</span>
          <span className="font-medium text-gray-800">顾客</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-xs text-gray-500">耐心</div>
          <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all ${getPatienceColor()}`}
              style={{ width: `${customer.patience}%` }}
            />
          </div>
        </div>
      </div>
      
      <div className="space-y-1 text-sm">
        <div className="flex items-center gap-2">
          <span className="text-amber-600">☕</span>
          <span className="font-medium">{getSizeLabel(customer.order.size)} {coffee?.name}</span>
        </div>
        
        <div className="flex items-center gap-4 text-gray-600">
          <span>{getSugarLabel(customer.order.sugar)}</span>
          <span>{getIceLabel(customer.order.ice)}</span>
        </div>
        
        {customer.order.flavors.length > 0 && (
          <div className="flex items-center gap-2 text-purple-600">
            <span>🍯</span>
            <span>{getFlavorNames()}</span>
          </div>
        )}
      </div>
    </div>
  );
}
