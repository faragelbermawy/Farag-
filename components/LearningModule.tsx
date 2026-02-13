
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Play, 
  Info, 
  CheckCircle, 
  BrainCircuit, 
  Droplets, 
  ShieldAlert, 
  Timer,
  ShieldCheck,
  AlertCircle,
  Heart,
  Home,
  AlertTriangle,
  Trophy,
  PartyPopper,
  CheckCircle2
} from 'lucide-react';
import { MODULES, PPE_DATA } from '../constants';
import { ModuleId, UserProgress } from '../types';

const LearningModule: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'info' | 'steps' | 'video'>('steps');
  const [ppeMode, setPpeMode] = useState<'donning' | 'doffing'>('donning');
  const [showIncentive, setShowIncentive] = useState(false);

  const module = MODULES.find(m => m.id === id);

  if (!module) return <div className="p-12 text-center text-slate-500 font-bold">Module not found</div>;

  const logPpeSuccess = (type: 'donning' | 'doffing') => {
    const saved = localStorage.getItem('mdro_user_progress');
    let progress: UserProgress = saved ? JSON.parse(saved) : {
      completedModules: [],
      quizScores: {},
      handWashStreak: 0,
      lastHandWash: '',
      totalHandWashes: 0,
      ppeDonningCount: 0,
      ppeDoffingCount: 0
    };

    if (type === 'donning') progress.ppeDonningCount = (progress.ppeDonningCount || 0) + 1;
    else progress.ppeDoffingCount = (progress.ppeDoffingCount || 0) + 1;

    localStorage.setItem('mdro_user_progress', JSON.stringify(progress));
    setShowIncentive(true);
    setTimeout(() => setShowIncentive(false), 2500);
  };

  const renderSteps = () => {
    if (id === ModuleId.PPE_PROTOCOLS) {
      return (
        <div className="space-y-8 animate-in fade-in duration-500">
          <div className="flex bg-slate-100 p-1.5 rounded-2xl">
            <button 
              onClick={() => setPpeMode('donning')}
              className={`flex-1 py-4 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition-all ${ppeMode === 'donning' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}
            >
              <ShieldCheck className="w-4 h-4" /> Donning (ارتداء)
            </button>
            <button 
              onClick={() => setPpeMode('doffing')}
              className={`flex-1 py-4 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition-all ${ppeMode === 'doffing' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-400'}`}
            >
              <AlertCircle className="w-4 h-4" /> Doffing (خلع)
            </button>
          </div>

          <div className="space-y-6">
            <div className={`flex items-center justify-between p-6 rounded-3xl border ${ppeMode === 'donning' ? 'bg-blue-50/50 border-blue-100' : 'bg-orange-50/50 border-orange-100'}`}>
               <div className="flex items-center gap-3">
                 <div className={`p-3 rounded-2xl text-white ${ppeMode === 'donning' ? 'bg-blue-600' : 'bg-orange-600'}`}>
                    {ppeMode === 'donning' ? <ShieldCheck className="w-6 h-6" /> : <AlertCircle className="w-6 h-6" />}
                 </div>
                 <div>
                    <h4 className="font-black text-slate-800">{ppeMode === 'donning' ? 'Proper Donning Sequence' : 'Safe Doffing Sequence'}</h4>
                    <p className="text-[11px] font-bold text-slate-500 uppercase">Follow Clinical Protocols</p>
                 </div>
               </div>
               <button 
                onClick={() => logPpeSuccess(ppeMode)}
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-3 rounded-2xl font-black text-xs flex items-center gap-2 shadow-lg shadow-emerald-100 active:scale-95 transition-all"
               >
                 <CheckCircle2 className="w-4 h-4" /> Log My Progress
               </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {(ppeMode === 'donning' ? PPE_DATA.donning : PPE_DATA.doffing).map((step, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex gap-6 hover:shadow-md transition-all">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 font-black text-lg ${ppeMode === 'donning' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'}`}>
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-black text-slate-800 text-lg mb-1">{step.title}</p>
                    <p className="text-sm text-slate-500 leading-relaxed font-medium">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (id === ModuleId.HAND_HYGIENE) {
      return (
        <div className="space-y-6 animate-in fade-in duration-500">
          <div className="p-6 bg-blue-600 text-white rounded-3xl shadow-xl flex items-center gap-4">
             <div className="bg-white/20 p-4 rounded-2xl"><Droplets className="w-8 h-8" /></div>
             <div>
                <h4 className="text-xl font-black">WHO 5 Moments</h4>
                <p className="text-sm opacity-80 font-medium">Critical times for hand hygiene in clinical areas.</p>
             </div>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {[
              { t: "Before touching a patient", d: "To protect the patient from germs on your hands." },
              { t: "Before clean/aseptic procedures", d: "To prevent germs from entering the patient's body." },
              { t: "After body fluid exposure risk", d: "To protect yourself and the environment." },
              { t: "After touching a patient", d: "When leaving the bedside after contact." },
              { t: "After touching surroundings", d: "After contact with objects in patient vicinity." }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-5 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
                <span className="text-4xl font-black text-blue-50">0{i+1}</span>
                <div>
                  <p className="font-black text-blue-900 leading-tight">{item.t}</p>
                  <p className="text-[11px] text-slate-400 font-bold mt-1 leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return <div className="py-12 text-center text-slate-400 font-bold italic">Default procedures view...</div>;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 relative">
      {/* SUCCESS OVERLAY */}
      {showIncentive && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-in fade-in zoom-in duration-300">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" />
          <div className="relative bg-white rounded-[3rem] p-10 shadow-2xl border-4 border-emerald-500 flex flex-col items-center text-center gap-4 max-w-xs">
            <div className="bg-emerald-100 p-6 rounded-full text-emerald-600">
               <PartyPopper className="w-16 h-16 animate-bounce" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-800">أحسنت يا بطل!</p>
              <p className="text-emerald-600 font-bold text-sm mt-1">Well done! +50 Safety XP</p>
            </div>
            <p className="text-slate-400 text-xs font-medium">تم تسجيل الالتزام بالمعايير في ملفك الشخصي.</p>
          </div>
        </div>
      )}

      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-slate-400 hover:text-green-600 font-bold transition-all"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </button>

      <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-slate-100">
        <div className="flex flex-col md:flex-row md:items-start justify-between mb-10 gap-6">
          <div className="space-y-4">
            <div className={`${module.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-xl`}><module.icon className="w-8 h-8" /></div>
            <div>
              <h2 className="text-3xl font-black text-slate-800">{module.title}</h2>
              <p className="text-slate-400 font-medium">{module.shortDesc}</p>
            </div>
          </div>
          <button 
            onClick={() => navigate(`/quiz/${module.id}`)} 
            className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-green-600 transition-all shadow-xl active:scale-95 flex items-center gap-2"
          >
            <BrainCircuit className="w-5 h-5" /> Knowledge Check
          </button>
        </div>

        <div className="flex bg-slate-50 p-1.5 rounded-2xl mb-10">
          {[
            { id: 'info', label: 'Guidelines', icon: Info },
            { id: 'steps', label: 'Procedures', icon: CheckCircle },
            { id: 'video', label: 'Video Training', icon: Play },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl font-bold transition-all text-xs md:text-sm ${
                activeTab === tab.id ? 'bg-white text-green-600 shadow-sm' : 'text-slate-400'
              }`}
            >
              <tab.icon className="w-4 h-4" /> {tab.label}
            </button>
          ))}
        </div>

        <div className="min-h-[300px]">
          {activeTab === 'info' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 space-y-6">
              <div className="p-8 bg-blue-50/50 rounded-3xl border border-blue-100 flex items-center gap-5">
                 <ShieldAlert className="w-12 h-12 text-blue-600 shrink-0" />
                 <div>
                    <h4 className="text-lg font-black text-slate-800">Why it matters</h4>
                    <p className="text-slate-500 font-medium leading-relaxed text-sm">Following clinical guidelines reduces hospital-acquired infections by up to 70%. Your commitment saves lives.</p>
                 </div>
              </div>
              <div className="p-8 bg-emerald-50/50 rounded-3xl border border-emerald-100 flex items-center gap-5">
                 <Trophy className="w-12 h-12 text-emerald-600 shrink-0" />
                 <div>
                    <h4 className="text-lg font-black text-slate-800">Earn Safety XP</h4>
                    <p className="text-slate-500 font-medium leading-relaxed text-sm">Perform the procedures correctly and use the 'Log Success' buttons to update your global rank.</p>
                 </div>
              </div>
            </div>
          )}
          {activeTab === 'steps' && renderSteps()}
          {activeTab === 'video' && (
            <div className="aspect-video bg-slate-900 rounded-3xl overflow-hidden flex items-center justify-center relative group border-4 border-white shadow-xl">
              <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1200" className="absolute inset-0 w-full h-full object-cover opacity-60" />
              <button className="z-10 bg-white p-6 rounded-full shadow-2xl hover:scale-110 transition-transform"><Play className="w-8 h-8 text-green-600 fill-green-600" /></button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LearningModule;
