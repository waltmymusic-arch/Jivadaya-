'use client';

import dynamic from 'next/dynamic';

const App = dynamic(() => import('../App'), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen bg-[#fffdfa] flex items-center justify-center">
      <div className="flex flex-col items-center space-y-4">
        <div className="w-12 h-12 rounded-full border-4 border-amber-500/20 border-t-amber-600 animate-spin" />
        <p className="font-cinzel text-amber-900 text-sm tracking-widest font-semibold uppercase">
          JIVADAYA • Loading Sacred Wisdom
        </p>
      </div>
    </div>
  ),
});

export default function Page() {
  return <App />;
}
