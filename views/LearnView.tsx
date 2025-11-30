import React, { useState } from 'react';
import { BookOpen, Mic, TrendingUp, Heart, Hammer, Laptop, Sprout } from 'lucide-react';
import { JobOption } from '../types';
import { JOB_OPTIONS, ALL_LESSONS } from '../constants';
import AICoachModal from '../components/AICoachModal';

const LearnView: React.FC = () => {
  const [targetJob, setTargetJob] = useState<JobOption | null>(null);
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);

  // Helper to get icon component
  const getIcon = (iconName: string, size: number) => {
    switch(iconName) {
      case 'Heart': return <Heart size={size}/>;
      case 'Hammer': return <Hammer size={size}/>;
      case 'Laptop': return <Laptop size={size}/>;
      case 'Sprout': return <Sprout size={size}/>;
      default: return <BookOpen size={size}/>;
    }
  };

  if (!targetJob) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 animate-fade-in">
        <div className="max-w-3xl w-full bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-blue-900 mb-4">Selamat Datang di MiraiConnect!</h2>
            <p className="text-gray-500 text-lg">Untuk memulai, silakan pilih <span className="font-bold text-red-500 border-b-2 border-red-200">Target Karir</span> Anda di Jepang.</p>
            <p className="text-sm text-gray-400 mt-2 bg-gray-50 inline-block px-3 py-1 rounded-full border">AI kami akan menyesuaikan kurikulum berdasarkan pilihan ini.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {JOB_OPTIONS.map((job) => (
              <button 
                key={job.id}
                onClick={() => setTargetJob(job)}
                className="flex items-start gap-5 p-5 border-2 border-transparent bg-gray-50 rounded-2xl hover:border-blue-500 hover:bg-blue-50 hover:shadow-lg transition text-left group"
              >
                <div className="bg-white text-gray-500 shadow-sm p-4 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition duration-300">
                  {getIcon(job.iconName, 24)}
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-800 group-hover:text-blue-700 transition">{job.label}</h3>
                  <p className="text-sm text-gray-500 mt-1 leading-snug group-hover:text-blue-600/70">{job.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const filteredLessons = ALL_LESSONS.filter(l => 
    l.category === 'General' || 
    l.category.toLowerCase().includes(targetJob.id === 'kenshuu' ? 'konstruksi' : targetJob.id)
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <AICoachModal 
        isOpen={isAIModalOpen} 
        onClose={() => setIsAIModalOpen(false)} 
        jobLabel={targetJob.label}
      />

      {/* Sidebar */}
      <div className="w-72 bg-white border-r border-gray-200 hidden md:flex flex-col p-6 sticky top-16 h-[calc(100vh-4rem)]">
        <h2 className="text-xl font-bold text-blue-900 mb-8 flex items-center gap-3 px-2">
          <BookOpen className="text-red-500 fill-current" /> MiraiLearn
        </h2>
        <nav className="space-y-2 flex-1">
          <button className="w-full text-left px-4 py-3 bg-blue-50 text-blue-700 rounded-xl font-medium flex items-center gap-3 transition">
            <TrendingUp size={20}/> Dashboard
          </button>
          <button className="w-full text-left px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-xl font-medium flex items-center gap-3 transition">
            <Mic size={20}/> Speaking & Pitch
          </button>
          <button className="w-full text-left px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-xl font-medium flex items-center gap-3 transition">
            <BookOpen size={20}/> Reading (Dokumen)
          </button>
        </nav>
        
        <div className="mt-auto p-5 bg-slate-900 text-white rounded-2xl shadow-lg shadow-slate-900/20">
          <div className="flex justify-between items-start mb-2">
            <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Target Job</p>
            <button onClick={() => setTargetJob(null)} className="text-[10px] text-blue-400 hover:text-blue-300 underline decoration-blue-400/30">Ubah</button>
          </div>
          <p className="font-bold flex items-center gap-2 text-sm text-slate-100">
            {getIcon(targetJob.iconName, 16)}
            {targetJob.label}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 md:p-10 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Halo, Budi Santoso</h1>
            <p className="text-gray-500 mt-1">Persiapan Tokutei Ginou: <span className="font-bold text-blue-600">{targetJob.label}</span></p>
          </div>
          <div className="bg-white px-5 py-2.5 rounded-full border border-gray-200 shadow-sm flex items-center gap-3">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="font-bold text-sm text-gray-700">Level Saat Ini: N5 (80%)</span>
          </div>
        </div>

        {/* AI Action Area */}
        <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-3xl p-8 md:p-10 text-white mb-10 shadow-xl shadow-blue-900/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-10 opacity-10 transform translate-x-10 -translate-y-10 transition duration-700 group-hover:scale-110 group-hover:rotate-12">
            <Mic size={200} />
          </div>
          <div className="relative z-10">
            <div className="inline-block bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold mb-4 border border-white/30">
                New Feature
            </div>
            <h3 className="text-2xl md:text-3xl font-bold mb-4">AI Coach: Simulasi Interview {targetJob.label}</h3>
            <p className="text-indigo-100 mb-8 max-w-lg text-lg leading-relaxed">
              AI akan mensimulasikan pertanyaan spesifik untuk bidang <b>{targetJob.label}</b>. Mari latihan memperkenalkan diri dan pengalaman kerja Anda.
            </p>
            <button 
                onClick={() => setIsAIModalOpen(true)}
                className="bg-white text-indigo-700 px-8 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg hover:shadow-xl hover:bg-gray-50 transform hover:-translate-y-0.5 transition"
            >
              <Mic size={20} /> Mulai Simulasi
            </button>
          </div>
        </div>

        {/* Lesson List */}
        <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-xl text-gray-800">Modul Rekomendasi (Personalized)</h3>
            <button className="text-sm text-blue-600 font-medium hover:underline">Lihat Semua</button>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredLessons.map((lesson) => (
            <div key={lesson.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-200 transition cursor-pointer flex flex-col justify-between group h-full">
              <div>
                <div className="flex justify-between items-start mb-4">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-md mb-2 inline-block ${
                        lesson.type === 'AI Roleplay' ? 'bg-purple-100 text-purple-700' : 
                        lesson.type === 'Speaking' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
                    }`}>
                        {lesson.type}
                    </span>
                    {lesson.type === 'AI Roleplay' && <div className="bg-purple-600 text-white p-1 rounded-full"><Mic size={12}/></div>}
                </div>
                <h4 className="font-bold text-lg text-gray-800 group-hover:text-blue-700 transition mb-2">{lesson.title}</h4>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center">
                <p className="text-sm text-gray-500 font-medium">Target: {lesson.level}</p>
                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-blue-600 group-hover:text-white transition">
                  <TrendingUp size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LearnView;
