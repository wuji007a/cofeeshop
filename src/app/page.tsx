'use client';

import dynamic from 'next/dynamic';

// 动态导入 GameBoard 避免 SSR 问题
const GameBoard = dynamic(() => import('@/components/GameBoard'), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen bg-amber-50 flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4">☕</div>
        <div className="text-xl text-amber-800">加载中...</div>
      </div>
    </div>
  ),
});

export default function Home() {
  return <GameBoard />;
}
