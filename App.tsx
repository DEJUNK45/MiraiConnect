import React, { useState } from 'react';
import HomeView from './views/HomeView';
import LearnView from './views/LearnView';
import MarketplaceView from './views/MarketplaceView';
import PartnerView from './views/PartnerView';

const App: React.FC = () => {
  const [view, setView] = useState('home');

  const renderView = () => {
    switch (view) {
      case 'home':
        return <HomeView setView={setView} />;
      case 'learn':
        return <LearnView />;
      case 'find-lkp':
        return <MarketplaceView />;
      case 'partner-view':
        return <PartnerView />;
      default:
        return <HomeView setView={setView} />;
    }
  };

  return (
    <div className="font-sans text-slate-800 bg-white min-h-screen flex flex-col">
      {/* Top Navbar */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 font-bold text-xl text-blue-900 cursor-pointer hover:opacity-80 transition"
            onClick={() => setView('home')}
          >
            <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center text-white font-serif shadow-md">M</div>
            MiraiConnect
          </div>
          
          <div className="hidden md:flex items-center gap-1 p-1 bg-gray-100 rounded-xl">
            <button 
                onClick={() => setView('home')} 
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition ${view === 'home' ? 'bg-white text-blue-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
                Beranda
            </button>
            <button 
                onClick={() => setView('learn')} 
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition ${view === 'learn' ? 'bg-white text-blue-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
                Belajar (AI)
            </button>
            <button 
                onClick={() => setView('find-lkp')} 
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition ${view === 'find-lkp' ? 'bg-white text-blue-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
                Cari LKP
            </button>
            <button 
                onClick={() => setView('partner-view')} 
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition ${view === 'partner-view' ? 'bg-white text-blue-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
                Mitra LKP
            </button>
          </div>

          <div className="flex items-center gap-4">
            <button className="text-sm font-bold text-blue-900 hover:underline">Masuk</button>
            <button className="bg-blue-900 text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-blue-800 shadow-lg shadow-blue-900/20 transition">
              Daftar Gratis
            </button>
          </div>
        </div>
      </nav>

      {/* View Switcher */}
      <main className="flex-1">
        {renderView()}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6">
        <div className="max-w-6xl mx-auto text-center md:text-left grid md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-bold text-xl text-white justify-center md:justify-start">
                <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center text-white font-serif">M</div>
                MiraiConnect
            </div>
            <p className="text-sm leading-relaxed">Membantu talenta Indonesia <br/>Go International dengan aman, terstruktur, dan transparan.</p>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6">Platform</h5>
            <ul className="space-y-3 text-sm">
              <li className="hover:text-white cursor-pointer transition">Cari LKP</li>
              <li className="hover:text-white cursor-pointer transition">AI Learning</li>
              <li className="hover:text-white cursor-pointer transition">Verifikasi Sertifikat</li>
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6">Mitra LKP</h5>
            <ul className="space-y-3 text-sm">
              <li className="hover:text-white cursor-pointer transition">Daftarkan LKP</li>
              <li className="hover:text-white cursor-pointer transition">Program Akselerasi</li>
              <li className="hover:text-white cursor-pointer transition">Login Partner</li>
            </ul>
          </div>
           <div>
            <h5 className="text-white font-bold mb-6">Hubungi Kami</h5>
            <ul className="space-y-3 text-sm">
              <li className="hover:text-white cursor-pointer transition">support@miraiconnect.id</li>
              <li className="hover:text-white cursor-pointer transition">+62 812 3456 7890</li>
              <li className="hover:text-white cursor-pointer transition">Jakarta, Indonesia</li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-slate-800 text-center text-xs text-slate-600">
          © 2024 MiraiConnect Indonesia. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;
