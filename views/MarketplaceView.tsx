import React, { useState } from 'react';
import { Search, Building, ShieldCheck, MapPin, Star } from 'lucide-react';
import { LKP_DATA } from '../constants';
import { LKP } from '../types';
import Badge from '../components/Badge';
import LKPDetailModal from '../components/LKPDetailModal';

const MarketplaceView: React.FC = () => {
  const [selectedLKP, setSelectedLKP] = useState<LKP | null>(null);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <LKPDetailModal 
        lkp={selectedLKP} 
        onClose={() => setSelectedLKP(null)} 
      />

      <div className="bg-white border-b sticky top-16 z-30 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col md:flex-row gap-4 items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Building className="text-red-500"/> Cari LKP Terpercaya
          </h2>
          <div className="flex w-full md:w-auto gap-2">
            <div className="relative flex-1 md:w-80">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Cari LKP, Kota, atau Program..." 
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-gray-50 focus:bg-white"
              />
            </div>
            <button className="bg-gray-100 hover:bg-gray-200 px-5 py-2.5 rounded-xl text-gray-700 font-medium transition">Filter</button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-8 flex items-start gap-4 shadow-sm">
          <ShieldCheck className="text-blue-600 mt-1 flex-shrink-0" size={28} />
          <div>
            <h4 className="font-bold text-blue-900 text-lg">Jaminan Keamanan MiraiConnect</h4>
            <p className="text-blue-700/80 mt-1 leading-relaxed">
              Semua LKP dengan badge <span className="font-bold bg-blue-100 px-1 rounded text-blue-800">Trusted Partner</span> telah diverifikasi legalitas SO (Sending Organization) dan memiliki rekam jejak memberangkatkan siswa minimal 90%.
            </p>
          </div>
        </div>

        <div className="grid gap-6">
          {LKP_DATA.map((lkp) => (
            <div key={lkp.id} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg hover:border-blue-200 transition duration-300 group">
              <div className="p-6 flex flex-col md:flex-row gap-8">
                <div className="w-full md:w-64 h-48 bg-gray-100 rounded-xl flex-shrink-0 flex flex-col items-center justify-center text-gray-400 font-bold overflow-hidden relative">
                    <img 
                        src={lkp.images && lkp.images.length > 0 ? lkp.images[0] : `https://picsum.photos/seed/${lkp.id}/300/200`} 
                        alt={lkp.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute top-2 left-2">
                        <Badge level={lkp.verifiedLevel} />
                    </div>
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-2 gap-2">
                      <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-700 transition">{lkp.name}</h3>
                      <div className="flex items-center gap-1.5 bg-yellow-50 px-2 py-1 rounded-lg border border-yellow-100">
                        <Star size={16} className="text-yellow-500 fill-current"/> 
                        <span className="font-bold text-gray-800">{lkp.rating}</span>
                        <span className="text-xs text-gray-400">({lkp.reviews})</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-500 text-sm flex items-center gap-1.5 mb-4">
                      <MapPin size={16} className="text-gray-400"/> {lkp.location}
                    </p>

                    <p className="text-gray-600 mb-6 line-clamp-2 leading-relaxed">{lkp.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {lkp.specialty.map((tag, idx) => (
                        <span key={idx} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-semibold border border-gray-200">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row items-center justify-between border-t border-gray-100 pt-5 mt-auto gap-4">
                    <div className="grid grid-cols-2 gap-8 w-full md:w-auto">
                      <div>
                        <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Success Rate</p>
                        <p className="font-bold text-green-600">{lkp.successRate}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Biaya Awal</p>
                        <p className="font-bold text-gray-800">{lkp.cost}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setSelectedLKP(lkp)}
                      className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold text-sm shadow-lg shadow-blue-600/20 transition"
                    >
                      Lihat Program
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarketplaceView;