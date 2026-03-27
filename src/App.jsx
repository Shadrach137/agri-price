import { useState } from 'react';
import { ToastProvider } from './components/Toast';
import Landing from './pages/Landing';
import FarmerDashboard from './pages/FarmerDashboard';
import TraderDashboard from './pages/TraderDashboard';
import MarketReaderDashboard from './pages/MarketReaderDashboard';

export default function App() {
  const [screen, setScreen] = useState('landing');

  const renderScreen = () => {
    switch (screen) {
      case 'farmer':
        return <FarmerDashboard onBack={() => setScreen('landing')} />;
      case 'trader':
        return <TraderDashboard onBack={() => setScreen('landing')} />;
      case 'reader':
        return <MarketReaderDashboard onBack={() => setScreen('landing')} />;
      default:
        return <Landing onSelect={setScreen} />;
    }
  };

  return (
    <ToastProvider>
      <div className="transition-all duration-300">
        {renderScreen()}
      </div>
    </ToastProvider>
  );
}
