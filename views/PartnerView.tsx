import React from 'react';
import { LayoutDashboard, Users, FileCheck, LineChart } from 'lucide-react';

const PartnerView: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Partner Hero */}
      <div className="bg-slate-900 text-white py-20 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative z-10">
            <div className="inline-block bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-xs font-bold mb-6 border border-green-500/20">
              MiraiConnect Partner Solution
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight">
              Dapatkan Calon Siswa <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">Berkualitas & Siap Kerja</span>
            </h1>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Platform manajemen LKP terintegrasi. Kami memfilter calon siswa dengan AI Assessment sebelum mereka mendaftar ke tempat Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-green-500 hover:bg-green-600 text-slate-900 px-8 py-4 rounded-xl font-bold shadow-lg shadow-green-500/20 transition transform hover:-translate-y-1">
                Daftarkan LKP Gratis
              </button>
              <button className="border border-white/20 hover:bg-white/5 text-white px-8 py-4 rounded-xl font-bold transition">
                Pelajari Syarat
              </button>
            </div>
          </div>
          
          {/* Dashboard Preview Mockup */}
          <div className="relative z-10">
            {/* Decorative background blob */}
            <div className="absolute -inset-10 bg-green-500/20 rounded-full blur-3xl opacity-30 animate-pulse"></div>
            
            <div className="bg-white rounded-2xl p-6 shadow-2xl text-slate-800 transform rotate-2 border border-slate-700/50 relative">
              <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-slate-900 p-2.5 rounded-xl text-white shadow-lg"><LayoutDashboard size={20}/></div>
                  <span className="font-bold text-lg">LPK Dashboard</span>
                </div>
                <div className="flex gap-2 text-sm">
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-bold text-xs border border-green-200">Elite Partner</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-blue-50 p-5 rounded-xl border border-blue-100">
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">Pendaftar Baru</p>
                  <p className="text-3xl font-bold text-blue-900">24 <span className="text-xs font-normal text-green-600 bg-green-100 px-1 rounded-md ml-1">+12%</span></p>
                </div>
                <div className="bg-purple-50 p-5 rounded-xl border border-purple-100">
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">Avg. JLPT Score</p>
                  <p className="text-3xl font-bold text-purple-900">N4 <span className="text-xs font-normal text-slate-500">(85%)</span></p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:bg-gray-50 transition cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full"></div>
                    <div>
                      <p className="font-bold text-sm text-gray-900">Ahmad Fikri</p>
                      <p className="text-xs text-gray-500">Target: Kaigo • Asal: Malang</p>
                    </div>
                  </div>
                  <button className="text-xs bg-slate-900 text-white px-3 py-1.5 rounded-lg hover:bg-slate-700 transition">Detail</button>
                </div>
                <div className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:bg-gray-50 transition cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full"></div>
                    <div>
                      <p className="font-bold text-sm text-gray-900">Siti Nurhaliza</p>
                      <p className="text-xs text-gray-500">Target: Pertanian • Asal: Bogor</p>
                    </div>
                  </div>
                  <button className="text-xs bg-slate-900 text-white px-3 py-1.5 rounded-lg hover:bg-slate-700 transition">Detail</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Join Section */}
      <div className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Kenapa LKP Anda Harus Bergabung?</h2>
            <p className="text-gray-500 mt-2">Tingkatkan kredibilitas dan dapatkan akses ke ribuan calon siswa.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 bg-white border border-gray-100 shadow-xl shadow-gray-200/50 rounded-3xl hover:-translate-y-2 transition duration-300">
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
              <Users size={28}/>
            </div>
            <h3 className="font-bold text-xl mb-3 text-slate-900">High Quality Leads</h3>
            <p className="text-gray-600 leading-relaxed">
              Siswa yang masuk lewat MiraiConnect sudah melewati tes dasar. Hemat waktu seleksi awal Anda.
            </p>
          </div>
          <div className="p-8 bg-white border border-gray-100 shadow-xl shadow-gray-200/50 rounded-3xl hover:-translate-y-2 transition duration-300">
            <div className="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-6">
              <FileCheck size={28}/>
            </div>
            <h3 className="font-bold text-xl mb-3 text-slate-900">Digital Trust Badge</h3>
            <p className="text-gray-600 leading-relaxed">
              Dapatkan badge "Verified" atau "Elite" untuk meningkatkan kepercayaan orang tua dan calon siswa.
            </p>
          </div>
          <div className="p-8 bg-white border border-gray-100 shadow-xl shadow-gray-200/50 rounded-3xl hover:-translate-y-2 transition duration-300">
            <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
              <LineChart size={28}/>
            </div>
            <h3 className="font-bold text-xl mb-3 text-slate-900">Monitoring Real-time</h3>
            <p className="text-gray-600 leading-relaxed">
              Pantau perkembangan belajar siswa bahkan sebelum mereka masuk asrama melalui dashboard kami.
            </p>
          </div>
        </div>
      </div>

      {/* Verification Steps */}
      <div className="bg-gray-50 py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16 text-slate-900">Proses Verifikasi Kemitraan</h2>
          <div className="space-y-8 relative">
            <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-gray-200 hidden md:block"></div>
            
            <div className="flex gap-6 items-start relative">
              <div className="bg-slate-900 text-white w-9 h-9 rounded-full flex items-center justify-center font-bold flex-shrink-0 z-10 ring-4 ring-gray-50">1</div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex-1">
                <h4 className="font-bold text-lg text-slate-900 mb-1">Registrasi & Upload Dokumen</h4>
                <p className="text-gray-600">Upload NIB, Izin LPK, dan Profil Lembaga. Jika memiliki SO (Sending Organization), lampirkan lisensi.</p>
              </div>
            </div>
            <div className="flex gap-6 items-start relative">
              <div className="bg-slate-900 text-white w-9 h-9 rounded-full flex items-center justify-center font-bold flex-shrink-0 z-10 ring-4 ring-gray-50">2</div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex-1">
                <h4 className="font-bold text-lg text-slate-900 mb-1">Validasi Tim MiraiConnect</h4>
                <p className="text-gray-600">Tim kami akan memverifikasi legalitas ke dinas terkait dan mengecek track record keberangkatan.</p>
              </div>
            </div>
            <div className="flex gap-6 items-start relative">
              <div className="bg-slate-900 text-white w-9 h-9 rounded-full flex items-center justify-center font-bold flex-shrink-0 z-10 ring-4 ring-gray-50">3</div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex-1">
                <h4 className="font-bold text-lg text-slate-900 mb-1">Aktivasi Dashboard Partner</h4>
                <p className="text-gray-600">Setelah lolos, Anda mendapat akses dashboard untuk menerima pendaftaran siswa dan mengelola kelas.</p>
              </div>
            </div>
          </div>
          
          <div className="mt-16 text-center">
            <button className="bg-slate-900 text-white px-12 py-5 rounded-xl font-bold text-lg hover:bg-slate-800 hover:shadow-2xl transition duration-300">
              Mulai Verifikasi Sekarang
            </button>
            <p className="mt-4 text-sm text-gray-500">Proses verifikasi memakan waktu 3-5 hari kerja.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnerView;
