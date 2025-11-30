import React, { useState, useEffect } from 'react';
import { X, MapPin, Star, ShieldCheck, CheckCircle, Users, Clock, Banknote, Building2, ChevronRight, ImageIcon, ExternalLink, TrendingUp } from 'lucide-react';
import { LKP } from '../types';
import Badge from './Badge';

interface LKPDetailModalProps {
  lkp: LKP | null;
  onClose: () => void;
}

const LKPDetailModal: React.FC<LKPDetailModalProps> = ({ lkp, onClose }) => {
  const [activeTab, setActiveTab] = useState<'programs' | 'facilities' | 'reviews'>('programs');
  const [selectedImage, setSelectedImage] = useState<string>('');

  useEffect(() => {
    if (lkp && lkp.images && lkp.images.length > 0) {
      setSelectedImage(lkp.images[0]);
    } else {
      setSelectedImage('');
    }
    // Reset tab when LKP changes
    setActiveTab('programs');
  }, [lkp]);

  if (!lkp) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-4xl h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col relative">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition"
        >
          <X size={20} />
        </button>

        {/* Hero Section */}
        <div className="h-48 md:h-64 relative bg-gray-200 shrink-0 group">
          {selectedImage ? (
            <img 
              src={selectedImage} 
              alt={lkp.name}
              className="w-full h-full object-cover transition-opacity duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400">
              <ImageIcon size={48} />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex items-end p-6 md:p-8">
            <div className="text-white w-full">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <Badge level={lkp.verifiedLevel} />
                    <span className="flex items-center gap-1 text-yellow-400 font-bold text-sm">
                      <Star size={14} fill="currentColor"/> {lkp.rating} ({lkp.reviews} Ulasan)
                    </span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold leading-tight">{lkp.name}</h2>
                  <p className="flex items-center gap-2 text-gray-300 mt-1 text-sm md:text-base">
                    <MapPin size={16} /> {lkp.location}
                  </p>
                </div>
                <div className="hidden md:block bg-white/10 backdrop-blur-md p-3 rounded-lg border border-white/20 min-w-[120px]">
                  <p className="text-xs text-gray-300 uppercase tracking-wider">Success Rate</p>
                  <p className="text-xl font-bold text-green-400">{lkp.successRate}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Thumbnail Gallery */}
        {lkp.images && lkp.images.length > 1 && (
          <div className="px-6 py-3 bg-gray-50 border-b border-gray-200 overflow-x-auto whitespace-nowrap scrollbar-hide">
            <div className="flex gap-3">
              {lkp.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`relative w-24 h-16 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all duration-200 ${
                    selectedImage === img 
                      ? 'border-blue-600 ring-2 ring-blue-100 shadow-md scale-105' 
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="border-b border-gray-200 bg-white sticky top-0 z-10">
          <div className="flex px-6 gap-8">
            <button 
              onClick={() => setActiveTab('programs')}
              className={`py-4 font-medium text-sm border-b-2 transition ${activeTab === 'programs' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            >
              Program & Biaya
            </button>
            <button 
              onClick={() => setActiveTab('facilities')}
              className={`py-4 font-medium text-sm border-b-2 transition ${activeTab === 'facilities' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            >
              Fasilitas
            </button>
            <button 
              onClick={() => setActiveTab('reviews')}
              className={`py-4 font-medium text-sm border-b-2 transition ${activeTab === 'reviews' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            >
              Ulasan Alumni
            </button>
          </div>
        </div>

        {/* Content Scroll Area */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50/50">
          
          {/* DESCRIPTION */}
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm mb-6">
            <h3 className="font-bold text-gray-800 mb-2">Tentang LKP</h3>
            <p className="text-gray-600 leading-relaxed text-sm">
              {lkp.description} Lembaga kami telah berdiri sejak 2015 dan memiliki izin resmi dari Kemnaker serta lisensi SO (Sending Organization) untuk program pemagangan dan Tokutei Ginou.
            </p>
          </div>

          {/* LOCATION SECTION (Added as requested) */}
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm mb-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <MapPin className="text-red-500" size={20}/> Lokasi Kampus
              </h3>
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lkp.location)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue-600 font-bold flex items-center gap-1 hover:underline"
              >
                Buka di Google Maps <ExternalLink size={12} />
              </a>
            </div>
            
            <div className="w-full h-48 bg-gray-100 rounded-xl overflow-hidden relative mb-3 border border-gray-200">
              <iframe 
                width="100%" 
                height="100%" 
                title="map"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(lkp.location)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                style={{border:0}} 
                loading="lazy"
              ></iframe>
            </div>
            <p className="text-gray-600 text-sm flex items-start gap-2">
              <MapPin size={16} className="text-gray-400 mt-0.5 shrink-0"/>
              {lkp.location}
            </p>
          </div>

          {/* TAB: PROGRAMS */}
          {activeTab === 'programs' && (
            <div className="space-y-4 animate-fade-in">
              <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2">
                <Banknote className="text-blue-600" size={20}/>
                Pilihan Program
              </h3>
              
              {lkp.programs.map((prog, idx) => (
                <div key={idx} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition">
                  <div className="p-5 border-b border-gray-100 flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-lg text-gray-900">{prog.title}</h4>
                      <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-gray-500">
                        <span className="flex items-center gap-1"><Clock size={14}/> {prog.duration}</span>
                        <span className="flex items-center gap-1"><Users size={14}/> Sisa Kuota: {prog.quota}</span>
                        <span className="flex items-center gap-1 text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100 font-medium">
                          <TrendingUp size={14}/> Target: {prog.levelTarget}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-gray-400">Total Biaya</p>
                        <p className="font-bold text-blue-700 text-lg">{prog.totalCost}</p>
                    </div>
                  </div>
                  <div className="p-5 bg-gray-50/50">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Apa yang Anda dapatkan:</p>
                    <div className="grid grid-cols-2 gap-y-2">
                      {prog.features.map((feat, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-gray-700">
                          <CheckCircle size={14} className="text-green-500" /> {feat}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB: FACILITIES */}
          {activeTab === 'facilities' && (
            <div className="animate-fade-in">
               <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2 mb-4">
                <Building2 className="text-blue-600" size={20}/>
                Fasilitas Belajar & Asrama
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {lkp.facilities.map((fac, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-xl border border-gray-200 flex items-center gap-3 shadow-sm hover:border-blue-200 transition">
                    <div className="bg-blue-50 p-2.5 rounded-lg text-blue-600">
                      <CheckCircle size={18}/>
                    </div>
                    <span className="font-medium text-gray-700">{fac}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* TAB: REVIEWS (Mock) */}
           {activeTab === 'reviews' && (
            <div className="space-y-4 animate-fade-in">
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-500">AP</div>
                  <div>
                    <p className="font-bold text-sm">Andi Pratama</p>
                    <div className="flex text-yellow-400 text-xs"><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/></div>
                  </div>
                  <span className="ml-auto text-xs text-gray-400">1 bulan lalu</span>
                </div>
                <p className="text-gray-600 text-sm italic">"Sensei-nya sangat ramah tapi disiplin. Fasilitas asrama bersih, dan benar-benar dibantu sampai dapat job di Osaka. Arigatou!"</p>
              </div>
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-500">RW</div>
                  <div>
                    <p className="font-bold text-sm">Rina Wati</p>
                    <div className="flex text-yellow-400 text-xs"><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/></div>
                  </div>
                  <span className="ml-auto text-xs text-gray-400">3 bulan lalu</span>
                </div>
                <p className="text-gray-600 text-sm italic">"Proses matching ke perusahaan Jepang sangat cepat. Saya hanya menunggu 2 bulan setelah lulus N4 langsung terbang."</p>
              </div>
            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="p-5 bg-white border-t border-gray-200 flex justify-between items-center shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-20">
          <div>
            <p className="text-xs text-gray-500">Tertarik bergabung?</p>
            <p className="text-sm font-bold text-blue-900">Konsultasi Gratis via WhatsApp</p>
          </div>
          <div className="flex gap-3">
             <button className="px-6 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition">
              Chat Admin
            </button>
            <button className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition flex items-center gap-2">
              Daftar Sekarang <ChevronRight size={18} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LKPDetailModal;