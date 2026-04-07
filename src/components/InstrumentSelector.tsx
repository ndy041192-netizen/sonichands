import React from 'react';
import { Piano, Drum, Music, Guitar, Wind, Sparkles, Activity, Mic2 } from 'lucide-react';
import { InstrumentType } from '../lib/audio';
import { cn } from '../lib/utils';
import { translations, Language } from '../lib/translations';

interface InstrumentSelectorProps {
  current: InstrumentType;
  onSelect: (type: InstrumentType) => void;
  lang: Language;
}

export const InstrumentSelector: React.FC<InstrumentSelectorProps> = ({ current, onSelect, lang }) => {
  const t = translations[lang].instruments;
  const instruments: { type: InstrumentType; icon: any; label: string }[] = [
    { type: 'piano', icon: Piano, label: t.piano },
    { type: 'drums', icon: Drum, label: t.drums },
    { type: 'violin', icon: Music, label: t.violin },
    { type: 'guitar', icon: Guitar, label: t.guitar },
    { type: 'flute', icon: Wind, label: t.flute },
    { type: 'xylophone', icon: Sparkles, label: t.xylophone },
    { type: 'synth', icon: Activity, label: t.synth },
    { type: 'cello', icon: Mic2, label: t.cello },
  ];
  return (
    <div className="grid grid-cols-4 md:flex md:flex-wrap gap-3 p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 max-w-full overflow-x-auto">
      {instruments.map((inst) => {
        const Icon = inst.icon;
        return (
          <button
            key={inst.type}
            onClick={() => onSelect(inst.type)}
            className={cn(
              "flex flex-col items-center gap-2 p-2 md:p-3 rounded-xl transition-all duration-300 min-w-[64px]",
              current === inst.type 
                ? "bg-blue-500 text-white shadow-lg shadow-blue-500/50 scale-105" 
                : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
            )}
          >
            <Icon size={20} />
            <span className="text-[10px] md:text-xs font-medium">{inst.label}</span>
          </button>
        );
      })}
    </div>
  );
};
