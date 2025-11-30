import React from 'react';
import { Mic, TrendingUp, ShieldCheck, Briefcase } from 'lucide-react';

interface HomeViewProps {
  setView: (view: string) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ setView }) => {
  return (
    <div className="flex flex-col min-h-screen font-sans text-slate-800">
      {/* Hero Section */}
      <header className="bg-gradient-to-r from-blue-900 to-slate-800 text-white pt-20 pb-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <div className="inline-block bg-blue-800/50 backdrop-blur-sm text-blue-200 px-4 py-1 rounded-full text-sm font-semibold mb-6 border border-blue-700/50">
              Platform #1 Kepercayaan Calon Pekerja Migran
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              Raih Karir Impian<br />
              di <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-400">Jepang</span> Dengan Aman
            </h1>
            <p className="text-lg text-blue-100 mb-8 max-w-lg leading-relaxed">
              Belajar bahasa Jepang berbasis AI sesuai bidang kerja, dan terhubung langsung dengan LKP (Lembaga Pelatihan) yang terverifikasi valid dan aman.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => setView('find-lkp')}
                className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-red-500/30 transition transform hover:-translate-y-1">
                Cari LKP Terpercaya
              </button>
              <button 
                onClick={() => setView('learn')}
                className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-white/20 transition">
                Coba AI Belajar
              </button>
            </div>
          </div>
          <div className="hidden md:block relative">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-2xl transform rotate-1 hover:rotate-0 transition duration-500">
              <div className="flex items-center gap-4 mb-4 border-b border-white/10 pb-4">
                <div className="bg-green-500 w-3 h-3 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                <span className="text-sm font-mono text-blue-200 tracking-wider">AI ANALYSIS ACTIVE...</span>
              </div>
              <div className="space-y-4">
                <div className="bg-slate-900/50 p-4 rounded-xl border border-white/5">
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-xs text-gray-300 font-medium">Target Karir: Perawat (Kaigo)</p>
                    <span className="text-[10px] bg-blue-500/30 px-2 py-0.5 rounded text-blue-200 border border-blue-500/30">Contoh</span>
                  </div>
                  <div className="w-full bg-gray-700 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-red-400 to-red-500 h-full rounded-full transition-all duration-1000 ease-out" style={{width: '65%'}}></div>
                  </div>
                  <p className="text-right text-xs mt-2 text-red-300 font-mono">N4 Level Progress: 65%</p>
                </div>
                <div className="bg-slate-900/50 p-4 rounded-xl border border-white/5 flex items-center gap-4">
                  <div className="bg-blue-500/20 p-3 rounded-full text-blue-400"><Mic size={20}/></div>
                  <div>
                    <p className="text-sm font-bold text-white">Latihan Bicara</p>
                    <p className="text-xs text-gray-400 mt-1">Intonasi Anda 90% akurat. Bagus!</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-10 -right-10 bg-white p-4 rounded-xl shadow-xl animate-bounce duration-[3000ms]">
                <div className="flex items-center gap-2">
                    <ShieldCheck className="text-green-500" size={24}/>
                    <div>
                        <p className="text-xs text-gray-500 font-bold">Terverifikasi</p>
                        <p className="text-sm font-bold text-slate-800">SO Resmi ✅</p>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </header>

      {/* Features */}
      <section className="py-24 bg-gray-50 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900">Solusi End-to-End ke Jepang</h2>
            <p className="text-lg text-gray-600">Kami mendampingi dari belajar huruf Hiragana pertama Anda sampai tanda tangan kontrak kerja di Tokyo.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-300">
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <TrendingUp size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-800">AI Kurikulum Karir</h3>
              <p className="text-gray-600 leading-relaxed">Belajar bahasa Jepang yang disesuaikan dengan lowongan kerja (Perawat, IT, Pertanian) bukan sekadar buku teks umum.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-300">
              <div className="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-800">Validasi LKP Ketat</h3>
              <p className="text-gray-600 leading-relaxed">Kami memverifikasi izin SO (Sending Organization) dan track record LKP agar Anda terhindar dari penipuan.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-300">
              <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
                <Briefcase size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-800">Penyaluran Kerja</h3>
              <p className="text-gray-600 leading-relaxed">LKP mitra kami terhubung langsung dengan TSK/AO di Jepang untuk percepatan karir Anda.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeView;
