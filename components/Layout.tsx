
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  ShieldAlert, 
  MessageSquare, 
  Timer, 
  Share2, 
  Award, 
  ClipboardList,
  QrCode,
  X,
  Trees,
  Code2,
  Check
} from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const [showQR, setShowQR] = useState(false);
  const [copied, setCopied] = useState(false);

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/learning', icon: BookOpen, label: 'Learning' },
    { path: '/assistant', icon: MessageSquare, label: 'AI Assistant' },
    { path: '/registry', icon: ClipboardList, label: 'Visitor Log' },
    { path: '/reminders', icon: Timer, label: 'Tracker' },
  ];

  const handleShare = async () => {
    const shareData = {
      title: 'Almoosa Health - Infection Control',
      text: 'شاهد تطبيق مكافحة العدوى والوقاية من MDRO بمستشفى الموسى للتأهيل. صممه Elbermawy LTC.',
      url: window.location.origin + window.location.pathname,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Share error or cancelled');
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareData.url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        alert('Copy Link: ' + shareData.url);
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      {/* Navigation for Desktop/Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 md:relative md:w-72 bg-white border-t md:border-t-0 md:border-r border-slate-200 z-50">
        <div className="p-8 hidden md:block">
          <div className="flex flex-col items-center text-center space-y-3 mb-8">
            <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Trees className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-black text-slate-800">Almoosa Health</h1>
              <p className="text-[10px] text-green-600 font-bold uppercase tracking-widest">Rehab & LTC</p>
            </div>
          </div>
          <div className="h-px bg-slate-100 w-full mb-6" />
        </div>
        
        <div className="flex flex-col h-full justify-between pb-2 md:pb-8">
          <ul className="flex md:flex-col justify-around md:justify-start p-2 md:p-4 gap-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`flex flex-col md:flex-row items-center gap-1 md:gap-4 px-3 py-2 md:px-5 md:py-4 rounded-2xl transition-all ${
                      isActive 
                        ? 'bg-green-50 text-green-700 font-bold shadow-sm' 
                        : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
                    }`}
                  >
                    <Icon className="w-5 h-5 md:w-6 md:h-6" />
                    <span className="text-[10px] md:text-sm">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden md:block px-4 space-y-2">
            <button 
              onClick={handleShare}
              className="w-full flex items-center gap-3 px-5 py-3 text-slate-500 hover:bg-green-50 hover:text-green-700 rounded-2xl transition-all font-bold text-sm"
            >
              {copied ? <Check className="w-5 h-5 text-green-600" /> : <Share2 className="w-5 h-5 text-green-600" />}
              <span>{copied ? 'Link Copied!' : 'Quick Share'}</span>
            </button>
            <div className="p-4 bg-slate-50 rounded-2xl mt-4 border border-slate-100 text-center">
               <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mb-1">Infection Control v5</p>
               <p className="text-[8px] font-bold text-green-700 uppercase tracking-tighter">By Elbermawy LTC</p>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-auto pb-24 md:pb-0">
        <div className="max-w-6xl mx-auto p-4 md:p-10">
          {/* Mobile Top Header */}
          <div className="flex md:hidden items-center justify-between mb-6 bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-3">
              <Trees className="w-6 h-6 text-green-600" />
              <span className="font-black text-slate-800 text-sm">Almoosa Health</span>
            </div>
            <button onClick={handleShare} className="p-2.5 bg-green-50 rounded-xl">
              {copied ? <Check className="w-5 h-5 text-green-600" /> : <Share2 className="w-5 h-5 text-green-600" />}
            </button>
          </div>
          
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
