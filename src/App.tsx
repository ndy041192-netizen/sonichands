import { useState } from 'react';
import { CameraView } from './components/CameraView';
import { InstrumentSelector } from './components/InstrumentSelector';
import { InstrumentType, soundEngine } from './lib/audio';
import { motion } from 'motion/react';
import { Music2, Play, Info, Globe } from 'lucide-react';
import { translations, Language } from './lib/translations';

export default function App() {
  const [instrument, setInstrument] = useState<InstrumentType>('piano');
  const [mode, setMode] = useState<'1P' | '2P'>('1P');
  const [hasStarted, setHasStarted] = useState(false);
  const [lang, setLang] = useState<Language>('ko');

  const t = translations[lang];

  const handleStart = async () => {
    await soundEngine.start();
    setHasStarted(true);
  };

  const handleInstrumentChange = (type: InstrumentType) => {
    setInstrument(type);
    soundEngine.setInstrument(type);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white font-sans selection:bg-blue-500/30">
      {/* Background Glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-blue-600/20 blur-[120px] rounded-full" />
        <div className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] bg-purple-600/20 blur-[120px] rounded-full" />
      </div>

      <main className="relative max-w-6xl mx-auto px-4 py-8 flex flex-col items-center gap-8">
        {/* Header & Lang Toggle */}
        <div className="w-full flex justify-between items-center">
          <div className="w-10" /> {/* Spacer */}
          <header className="text-center space-y-2">
            <motion.div 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="flex items-center justify-center gap-3"
            >
              <div className="p-2 bg-blue-500 rounded-xl shadow-lg shadow-blue-500/50">
                <Music2 size={32} />
              </div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tighter bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                {t.title}
              </h1>
            </motion.div>
            <p className="text-white/50 font-medium">{t.subtitle}</p>
          </header>
          
          <button 
            onClick={() => setLang(lang === 'ko' ? 'en' : 'ko')}
            className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 transition-all flex items-center gap-2"
          >
            <Globe size={20} className="text-blue-400" />
            <span className="text-xs font-bold uppercase">{lang}</span>
          </button>
        </div>

        {!hasStarted ? (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center gap-8 py-10 md:py-20"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
              <div className="p-6 bg-white/5 rounded-3xl border border-white/10 space-y-4">
                <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center text-blue-400">
                  <Info size={24} />
                </div>
                <h3 className="text-xl font-bold">{t.howToPlay}</h3>
                <ul className="space-y-2 text-sm text-white/60">
                  {t.instructions.map((inst, i) => (
                    <li key={i}>• {inst}</li>
                  ))}
                </ul>
              </div>
              <div className="p-6 bg-white/5 rounded-3xl border border-white/10 space-y-4">
                <div className="w-12 h-12 bg-purple-500/20 rounded-2xl flex items-center justify-center text-purple-400">
                  <Play size={24} />
                </div>
                <h3 className="text-xl font-bold">{t.ready}</h3>
                <p className="text-sm text-white/60">
                  {t.readyText}
                </p>
                <button 
                  onClick={handleStart}
                  className="w-full py-4 bg-white text-black font-bold rounded-2xl hover:bg-blue-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  {t.startBtn}
                  <Play size={18} className="fill-current group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full space-y-8"
          >
            {/* Controls */}
            <div className="flex flex-wrap items-center justify-center gap-6">
              <div className="flex bg-white/5 p-1.5 rounded-2xl border border-white/10">
                <button 
                  onClick={() => setMode('1P')}
                  className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${mode === '1P' ? 'bg-white text-black shadow-lg' : 'text-white/50 hover:text-white'}`}
                >
                  {t.onePlayer}
                </button>
                <button 
                  onClick={() => setMode('2P')}
                  className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${mode === '2P' ? 'bg-white text-black shadow-lg' : 'text-white/50 hover:text-white'}`}
                >
                  {t.twoPlayers}
                </button>
              </div>
              
              <InstrumentSelector current={instrument} onSelect={handleInstrumentChange} lang={lang} />
            </div>

            {/* Main View */}
            <CameraView mode={mode} lang={lang} instrument={instrument} />

            {/* Footer Info */}
            <div className="flex justify-center gap-8 text-white/30 text-xs font-medium uppercase tracking-widest">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                {t.trackingActive}
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                {t.audioReady}
              </div>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
