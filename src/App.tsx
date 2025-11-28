import React from 'react'
import { TradeScreen } from './pages/TradeScreen'

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-900">
  <div className="h-[844px] w-[390px] max-w-full max-h-screen bg-[#050608] text-white shadow-2xl rounded-[32px] overflow-hidden border border-neutral-800">
    <TradeScreen />
  </div>
</div>

  )
}

export default App
