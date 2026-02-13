
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Trophy, 
  Flame, 
  ChevronRight, 
  CheckCircle2, 
  AlertTriangle,
  ArrowUpRight,
  ShieldCheck,
  PlayCircle,
  Trees,
  Code2,
  Medal,
  Hand,
  Share2,
  Award
} from 'lucide-react';
import { MODULES } from '../constants';
import { UserProgress } from '../types';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState<UserProgress>({
    completedModules: [],
    quizScores: {},
    handWashStreak: 0,
    lastHandWash: '',
    totalHandWashes: 0,
    ppeDonningCount: 0,
    ppeDoffingCount: 0
  });

  useEffect(() => {
    const savedProgress = localStorage.getItem('mdro_user_progress');
    if (savedProgress) {
      try {
        const parsed = JSON.parse(savedProgress);
        setProgress(prev => ({ ...prev, ...parsed }));
      } catch (e) {
        console.error("Progress parse error", e);
      }
    }
  }, []);

  const quizXP = (Object.values(progress.quizScores) as number[]).reduce((acc: number, score: number) => acc + (score * 100), 0);
  const totalXP = quizXP + 
                  ((progress.totalHandWashes || 0) * 10) + 
                  ((progress.ppeDonningCount || 0) * 50) + 
                  ((progress.ppeDoffingCount || 0) * 50);

  const handleShareProgress = async () => {
    const text = `أنا الآن بطل في مكافحة العدوى بمستشفى الموسى! 🛡️\n\n- غسيل أيدي: ${progress.totalHandWashes || 0} مرة\n- إلتزام PPE: ${(progress.ppeDonningCount || 0) + (progress.ppeDoffingCount || 0)} مرة\n- رصيد نقاط: ${totalXP} XP\n\nتطبيق مكافحة العدوى - Elbermawy LTC`;
    
    if (navigator.share) {
      try {
        await navigator.share({ title: 'إنجازي في مكافحة العدوى', text });
      } catch (err) {}
    } else {
      await navigator.clipboard.writeText(text);
      alert('تم نسخ إنجازاتك! شاركها الآن.');
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-12">
      <section className="bg-slate-900 rounded-[2.5rem] p-8 md:p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 -m-8 opacity-5"><Award className="w-64 h-64" /></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between gap-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 bg-green-600 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border border-green-500">
               <Trees className="w-3 h-3" /> Almoosa Health
            </div>
            <h1 className="text-4xl font-black">Patient Safety <span className="text-green-500">Hero Hub</span></h1>
            <p className="text-slate-400 max-w-md">Master infection control and track your daily success logs here.</p>
            <div className="flex gap-4 pt-4">
              <button onClick={handleShareProgress} className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl flex items-center gap-2 text-sm font-bold hover:bg-white/20 transition-all">
                <Share2 className="w-4 h-4" /> Share My Rank
              </button>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-md p-6 rounded-3xl border border-white/10 text-center flex flex-col items-center justify-center min-w-[160px]">
            <Medal className="w-10 h-10 text-green-500 mb-2" />
            <p className="text-sm font-bold opacity-50 uppercase tracking-widest">Total XP</p>
            <p className="text-3xl font-black text-green-400">{totalXP.toLocaleString()}</p>
          </div>
        </div>
      </section>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-emerald-600 text-white p-8 rounded-[2.5rem] flex items-center gap-6 shadow-xl relative group">
           <div className="bg-white/20 p-5 rounded-2xl shrink-0"><Hand className="w-10 h-10" /></div>
           <div>
             <h3 className="text-lg font-black opacity-80 uppercase tracking-tight">Hand Hygiene Logs</h3>
             <p className="text-4xl font-black">{progress.totalHandWashes || 0}</p>
             <p className="text-xs font-bold mt-1">Total Verified Sessions</p>
           </div>
           <Hand className="absolute bottom-2 right-4 w-12 h-12 opacity-10 rotate-12 group-hover:scale-125 transition-transform" />
        </div>
        <div className="bg-blue-600 text-white p-8 rounded-[2.5rem] flex items-center gap-6 shadow-xl relative group">
           <div className="bg-white/20 p-5 rounded-2xl shrink-0"><ShieldCheck className="w-10 h-10" /></div>
           <div>
             <h3 className="text-lg font-black opacity-80 uppercase tracking-tight">PPE Mastery Logs</h3>
             <p className="text-4xl font-black">{(progress.ppeDonningCount || 0) + (progress.ppeDoffingCount || 0)}</p>
             <p className="text-xs font-bold mt-1">Correct Entry/Exit Actions</p>
           </div>
           <ShieldCheck className="absolute bottom-2 right-4 w-12 h-12 opacity-10 -rotate-12 group-hover:scale-125 transition-transform" />
        </div>
      </div>

      <section>
        <div className="flex items-center justify-between mb-8 px-4">
          <h3 className="text-2xl font-black text-slate-800">Learning Path</h3>
          <button onClick={() => navigate('/learning')} className="text-green-600 text-xs font-black flex items-center gap-1 uppercase tracking-widest">View All <ArrowUpRight className="w-4 h-4" /></button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MODULES.map((mod) => (
            <button key={mod.id} onClick={() => navigate(`/learning/${mod.id}`)} className="group flex items-center gap-5 p-6 bg-white hover:bg-slate-50 border border-slate-100 rounded-[2rem] transition-all text-left shadow-sm">
              <div className={`${mod.color} w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg transition-transform group-hover:scale-110`}><mod.icon className="w-7 h-7" /></div>
              <div className="flex-1">
                <h4 className="font-black text-slate-800 group-hover:text-green-600 transition-colors">{mod.title}</h4>
                <p className="text-[11px] text-slate-400 font-medium mt-0.5">{mod.shortDesc}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-200 group-hover:text-green-600 transition-colors" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
