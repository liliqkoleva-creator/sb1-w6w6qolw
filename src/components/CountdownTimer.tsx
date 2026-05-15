import { useEffect, useState } from 'react';
import { Zap } from 'lucide-react';

const DURATION = 24 * 60 * 60;

function getStoredEnd(): number {
  const stored = localStorage.getItem('timer_end');
  if (stored) return parseInt(stored, 10);
  const end = Date.now() + DURATION * 1000;
  localStorage.setItem('timer_end', String(end));
  return end;
}

function TimeBlock({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div
        className="font-mono font-black leading-none tabular-nums rounded-xl px-4 py-2"
        style={{
          fontSize: 'clamp(2rem, 6vw, 3.2rem)',
          color: '#00aa2e',
          background: 'rgba(255,255,255,0.85)',
          border: '2px solid rgba(0,200,50,0.4)',
          boxShadow: '0 0 16px rgba(0,210,60,0.35), 0 0 32px rgba(0,210,60,0.15)',
          textShadow: '0 0 10px rgba(0,210,60,0.8), 0 0 22px rgba(0,210,60,0.4)',
          letterSpacing: '-0.02em',
          minWidth: '2.4ch',
          textAlign: 'center',
        }}
      >
        {value}
      </div>
      <span
        className="text-xs font-bold tracking-widest uppercase mt-2"
        style={{ color: '#2a7a40', textShadow: 'none' }}
      >
        {label}
      </span>
    </div>
  );
}

function Colon() {
  return (
    <span
      className="font-black leading-none self-start mt-2"
      style={{
        fontSize: 'clamp(1.8rem, 5vw, 2.8rem)',
        color: '#00aa2e',
        textShadow: '0 0 8px rgba(0,200,60,0.5)',
        opacity: 0.8,
      }}
    >
      :
    </span>
  );
}

export default function CountdownTimer() {
  const [seconds, setSeconds] = useState(() => {
    const end = getStoredEnd();
    return Math.max(0, Math.floor((end - Date.now()) / 1000));
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const end = getStoredEnd();
      setSeconds(Math.max(0, Math.floor((end - Date.now()) / 1000)));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const h = String(Math.floor(seconds / 3600)).padStart(2, '0');
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');

  return (
    <div
      className="w-full px-4 py-5 text-center"
      style={{
        background: 'linear-gradient(135deg, #f5fdf7 0%, #edfaf1 50%, #f2fbf5 100%)',
        borderBottom: '2px solid rgba(0,200,50,0.25)',
        boxShadow: '0 4px 24px rgba(0,200,50,0.12)',
      }}
    >
      <div className="flex items-center justify-center gap-2 mb-4">
        <Zap
          className="w-4 h-4 flex-shrink-0"
          style={{ color: '#00aa2e', filter: 'drop-shadow(0 0 5px rgba(0,200,60,0.7))' }}
        />
        <p
          className="font-bold tracking-widest uppercase text-xs md:text-sm"
          style={{ color: '#1a5c2e', letterSpacing: '0.1em' }}
        >
          ВЗЕМИ САМО СЕГА ВТОРИ БРОЙ С&nbsp;
          <span
            style={{
              color: '#00aa2e',
              textShadow: '0 0 8px rgba(0,200,60,0.5)',
              fontWeight: 900,
            }}
          >
            50% ОТСТЪПКА
          </span>
          &nbsp;ЗА ПРИЯТЕЛ
        </p>
        <Zap
          className="w-4 h-4 flex-shrink-0"
          style={{ color: '#00aa2e', filter: 'drop-shadow(0 0 5px rgba(0,200,60,0.7))' }}
        />
      </div>

      <div className="flex items-end justify-center gap-2 md:gap-4">
        <TimeBlock value={h} label="часа" />
        <Colon />
        <TimeBlock value={m} label="минути" />
        <Colon />
        <TimeBlock value={s} label="секунди" />
      </div>

      <p
        className="text-xs mt-3 tracking-widest uppercase"
        style={{ color: 'rgba(0,140,40,0.6)' }}
      >
        Офертата изтича след
      </p>
    </div>
  );
}


