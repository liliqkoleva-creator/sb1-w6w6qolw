import { useEffect, useRef } from 'react';
import { BookOpen, Leaf, Brain, Star, Phone, CheckCircle2, ChevronDown, Flower2, Heart, Sparkles, Moon, ShieldCheck, Mail } from 'lucide-react';
import CountdownTimer from './components/CountdownTimer';
import OrderForm from './components/OrderForm';
import LeadForm from './components/LeadForm';

function useScrollAnimation() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.07 }
    );
    document.querySelectorAll('.scroll-animate').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function FloralDivider({ light = false }: { light?: boolean }) {
  const lineColor = light ? 'linear-gradient(to right, transparent, rgba(255,255,255,0.5))' : 'linear-gradient(to right, transparent, #8fd4a0)';
  const lineColorR = light ? 'linear-gradient(to left, transparent, rgba(255,255,255,0.5))' : 'linear-gradient(to left, transparent, #8fd4a0)';
  return (
    <div className="flex items-center justify-center py-6 px-4 overflow-hidden">
      <div className="flex-1 max-w-40 h-px" style={{ background: lineColor }} />
      <div className="flex items-center gap-3 mx-5">
        <Flower2 className="w-4 h-4 bloom-2" style={{ color: light ? 'rgba(255,255,255,0.8)' : '#c8a0d8' }} />
        <Leaf className="w-3.5 h-3.5 leaf-1" style={{ color: light ? 'rgba(255,255,255,0.7)' : '#5aaa6a' }} />
        <div className="w-2 h-2 rounded-full sparkle-1" style={{ background: light ? 'rgba(255,255,255,0.6)' : '#5aaa6a' }} />
        <Leaf className="w-3.5 h-3.5 leaf-2" style={{ color: light ? 'rgba(255,255,255,0.7)' : '#5aaa6a', transform: 'scaleX(-1)' }} />
        <Flower2 className="w-4 h-4 bloom-1" style={{ color: light ? 'rgba(255,255,255,0.8)' : '#c8a0d8' }} />
      </div>
      <div className="flex-1 max-w-40 h-px" style={{ background: lineColorR }} />
    </div>
  );
}

export default function App() {
  useScrollAnimation();
  const orderRef = useRef<HTMLDivElement>(null);

  const scrollToOrder = () => {
    orderRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen" style={{ background: '#f8fdf6' }}>
      <style>{`
        /*
          PALETTE — живо, пролетно, цъфтящо
          Свежо зелено: #5aaa6a (акцент) · #8fd4a0 (пастел) · #d4f0dc (фон)
          Топло розово: #c8a0d8 (акцент) · #ddc0ea (пастел) · #f5eefa (фон)
          Крем:         #f8fdf6 · #f2fbf5
          Тъмно:        #2a3d2e (заглавия) · #4a6050 (тяло)
        */

        /*
          UPDATED PALETTE — лавандулово-лилаво вместо розово
          Лилаво пастел: #c8a0d8 (акцент) · #ddc0ea (пастел) · #f5eefa (фон)
          Свежо зелено:  #5aaa6a (акцент) · #8fd4a0 (пастел) · #d4f0dc (фон)
        */

        * { font-family: Georgia, 'Times New Roman', serif; }
        .serif { font-family: Georgia, 'Times New Roman', serif; }

        /* ── АНИМАЦИИ ── */
        @keyframes float-up {
          0%   { transform: translateY(0px) rotate(0deg); opacity: 0.7; }
          50%  { transform: translateY(-18px) rotate(8deg); opacity: 1; }
          100% { transform: translateY(0px) rotate(0deg); opacity: 0.7; }
        }
        @keyframes float-sway {
          0%   { transform: translateY(0) rotate(-6deg); }
          33%  { transform: translateY(-12px) rotate(4deg); }
          66%  { transform: translateY(-6px) rotate(-3deg); }
          100% { transform: translateY(0) rotate(-6deg); }
        }
        @keyframes bloom {
          0%   { transform: scale(0.85) rotate(-5deg); opacity: 0.6; }
          50%  { transform: scale(1.08) rotate(3deg); opacity: 1; }
          100% { transform: scale(0.85) rotate(-5deg); opacity: 0.6; }
        }
        @keyframes bloom-fast {
          0%   { transform: scale(0.9); opacity: 0.7; }
          50%  { transform: scale(1.12); opacity: 1; }
          100% { transform: scale(0.9); opacity: 0.7; }
        }
        @keyframes leaf-spin {
          0%   { transform: rotate(0deg) translateX(0); }
          25%  { transform: rotate(10deg) translateX(4px); }
          75%  { transform: rotate(-10deg) translateX(-4px); }
          100% { transform: rotate(0deg) translateX(0); }
        }
        @keyframes sparkle-pop {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50%       { transform: scale(1.4); opacity: 1; }
        }
        @keyframes drift-left {
          0%   { transform: translateX(0) translateY(0) rotate(0deg); opacity: 0; }
          10%  { opacity: 0.8; }
          90%  { opacity: 0.6; }
          100% { transform: translateX(-120px) translateY(-80px) rotate(45deg); opacity: 0; }
        }
        @keyframes pulse-ring {
          0%   { box-shadow: 0 0 0 0 rgba(90,170,106,0.4); }
          70%  { box-shadow: 0 0 0 14px rgba(90,170,106,0); }
          100% { box-shadow: 0 0 0 0 rgba(90,170,106,0); }
        }
        @keyframes shimmer-text {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes wave-gentle {
          0%,100% { transform: scaleY(1); }
          50%     { transform: scaleY(1.04); }
        }
        @keyframes petal-fall {
          0%   { transform: translateY(-20px) rotate(0deg); opacity: 0; }
          15%  { opacity: 1; }
          100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
        }

        .float-1 { animation: float-up 4s ease-in-out infinite; }
        .float-2 { animation: float-up 5.5s ease-in-out infinite 0.8s; }
        .float-3 { animation: float-sway 6s ease-in-out infinite 1.2s; }
        .float-4 { animation: float-up 4.8s ease-in-out infinite 2s; }
        .bloom-1 { animation: bloom 5s ease-in-out infinite; }
        .bloom-2 { animation: bloom 6.5s ease-in-out infinite 1.5s; }
        .bloom-3 { animation: bloom-fast 3.5s ease-in-out infinite 0.5s; }
        .leaf-1  { animation: leaf-spin 4s ease-in-out infinite; }
        .leaf-2  { animation: leaf-spin 6s ease-in-out infinite 1s; }
        .sparkle-1 { animation: sparkle-pop 2.5s ease-in-out infinite; }
        .sparkle-2 { animation: sparkle-pop 3.2s ease-in-out infinite 0.7s; }
        .sparkle-3 { animation: sparkle-pop 2.8s ease-in-out infinite 1.4s; }

        .scroll-animate {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.75s cubic-bezier(.16,1,.3,1), transform 0.75s cubic-bezier(.16,1,.3,1);
        }
        .scroll-animate.animate-in { opacity: 1; transform: translateY(0); }

        /* Cards */
        .luxury-card {
          background: rgba(255,255,255,0.95);
          border: 1px solid rgba(90,170,106,0.15);
          border-radius: 24px;
          box-shadow: 0 2px 24px rgba(90,170,106,0.08), 0 1px 4px rgba(0,0,0,0.03);
          transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
        }
        .luxury-card:hover {
          transform: translateY(-4px);
          border-color: rgba(90,170,106,0.28);
          box-shadow: 0 16px 48px rgba(90,170,106,0.14), 0 2px 8px rgba(0,0,0,0.05);
        }

        /* Buttons */
        .btn-regal {
          background: linear-gradient(135deg, #c8a0d8, #a070c0);
          border-radius: 60px;
          box-shadow: 0 6px 28px rgba(160,112,192,0.38);
          transition: all 0.25s ease;
          color: white;
          font-weight: 600;
          letter-spacing: 0.05em;
          font-family: Georgia, serif;
        }
        .btn-regal:hover {
          background: linear-gradient(135deg, #f0b0c8, #b880d8);
          box-shadow: 0 10px 36px rgba(160,112,192,0.55);
          transform: translateY(-2px);
        }
        .btn-forest {
          background: linear-gradient(135deg, #5aaa6a, #3d8a50);
          border-radius: 60px;
          box-shadow: 0 6px 28px rgba(61,138,80,0.38);
          transition: all 0.25s ease;
          color: white;
          font-weight: 600;
          letter-spacing: 0.05em;
          font-family: Georgia, serif;
          animation: pulse-ring 2.5s ease-out infinite;
        }
        .btn-forest:hover {
          background: linear-gradient(135deg, #6aba7a, #4d9a60);
          box-shadow: 0 10px 36px rgba(61,138,80,0.55);
          transform: translateY(-2px);
          animation: none;
        }

        /* Backgrounds */
        .bg-hero  { background: linear-gradient(145deg, #f5fdf7 0%, #fdf5f8 35%, #f0faf2 70%, #fdf8f2 100%); }
        .bg-sage  { background: linear-gradient(160deg, #edfaf1 0%, #d8f2e2 100%); }
        .bg-plum  { background: linear-gradient(160deg, #f8f2fd 0%, #f0e5f8 100%); }
        .bg-ivory { background: #f8fdf6; }
        .bg-mixed { background: linear-gradient(135deg, #f2fbf5 0%, #fdf2f6 100%); }
        .bg-deep  { background: linear-gradient(145deg, #1e3828 0%, #2a2035 100%); }

        /* Tag chips */
        .chip-purple { background: rgba(200,160,216,0.14); color: #8050a8; border: 1px solid rgba(200,160,216,0.3); border-radius: 60px; }
        .chip-green  { background: rgba(90,170,106,0.12); color: #3d7a50; border: 1px solid rgba(90,170,106,0.28); border-radius: 60px; }

        /* Inputs */
        input, textarea {
          background: rgba(255,255,255,0.97) !important;
          border: 1.5px solid rgba(90,170,106,0.3) !important;
          color: #2a3d2e !important;
          border-radius: 14px !important;
          font-family: Georgia, serif !important;
        }
        input::placeholder, textarea::placeholder {
          color: rgba(61,138,80,0.4) !important;
        }
        input:focus, textarea:focus {
          outline: none !important;
          border-color: #5aaa6a !important;
          box-shadow: 0 0 0 3px rgba(90,170,106,0.15) !important;
        }

        /* Gradient text */
        .text-regal {
          background: linear-gradient(135deg, #a070c0, #d4b0e8, #a070c0);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer-text 4s ease infinite;
        }
        .text-forest {
          background: linear-gradient(135deg, #3d8a50, #6aba7a, #3d8a50);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer-text 5s ease infinite;
        }

        /* Decorative ring */
        .photo-ring {
          background: linear-gradient(135deg, #8fd4a0, #c8a0d8, #8fd4a0);
          background-size: 200% 200%;
          animation: shimmer-text 6s ease infinite;
          padding: 3px;
          border-radius: 28px;
        }
        .photo-inner {
          border-radius: 25px;
          overflow: hidden;
        }

        /* Shimmer badge */
        .badge-glow {
          background: white;
          border-radius: 18px;
          box-shadow: 0 8px 32px rgba(90,170,106,0.2), 0 2px 8px rgba(0,0,0,0.05);
          border: 1px solid rgba(90,170,106,0.2);
        }

        /* Petal decoration */
        .petal-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: linear-gradient(135deg, #c8a0d8, #5aaa6a);
          display: inline-block;
          animation: bloom-fast 3s ease-in-out infinite;
        }

        /* Floating petals overlay */
        .petal {
          position: fixed;
          pointer-events: none;
          font-size: 18px;
          animation: petal-fall linear infinite;
          z-index: 0;
        }

        /* Section wave borders */
        .wave-top {
          animation: wave-gentle 8s ease-in-out infinite;
          transform-origin: center bottom;
        }
      `}</style>

      <CountdownTimer />

      {/* ── FLOATING LEAVES OVERLAY ── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 1 }}>
        {[
          { left: '8%',  delay: '0s',   dur: '12s', size: 16, rot: 20,  color: '#5aaa6a', op: 0.35 },
          { left: '18%', delay: '3s',   dur: '15s', size: 12, rot: -15, color: '#8fd4a0', op: 0.3 },
          { left: '30%', delay: '6s',   dur: '11s', size: 14, rot: 30,  color: '#c8a0d8', op: 0.3 },
          { left: '55%', delay: '1.5s', dur: '14s', size: 10, rot: -25, color: '#5aaa6a', op: 0.28 },
          { left: '72%', delay: '8s',   dur: '16s', size: 18, rot: 10,  color: '#8fd4a0', op: 0.32 },
          { left: '85%', delay: '4s',   dur: '13s', size: 12, rot: -10, color: '#c8a0d8', op: 0.28 },
          { left: '92%', delay: '10s',  dur: '18s', size: 10, rot: 40,  color: '#5aaa6a', op: 0.25 },
        ].map((p, i) => (
          <div key={i} style={{
            position: 'absolute',
            top: '-30px',
            left: p.left,
            width: p.size,
            height: p.size,
            opacity: p.op,
            animation: `petal-fall ${p.dur} linear ${p.delay} infinite`,
          }}>
            <svg viewBox="0 0 24 24" fill={p.color} style={{ transform: `rotate(${p.rot}deg)` }}>
              <path d="M17 8C8 10 5.9 16.17 3.82 19.5c1.41.51 2.82.5 4.18-.5 3.5-2.5 5-8 9-11z"/>
            </svg>
          </div>
        ))}
      </div>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(145deg, #f5fdf7 0%, #eef8f2 50%, #fdf5f8 100%)', minHeight: '90vh' }}>

        {/* Split hero: text panel left + photo right */}
        <div className="relative w-full flex flex-col md:flex-row scroll-animate" style={{ minHeight: '90vh' }}>

          {/* Left — solid dark-green text panel */}
          <div
            className="relative z-10 flex flex-col justify-center px-10 md:px-14 lg:px-16 py-16 md:py-20"
            style={{
              flex: '0 0 auto',
              width: 'clamp(280px, 36%, 480px)',
              background: 'linear-gradient(160deg, #1a3325 0%, #0f2218 100%)',
              boxShadow: '6px 0 40px rgba(0,0,0,0.35)',
            }}
          >
            {/* Logo */}
            <div className="mb-8">
              <img
                src="/ChatGPT_Image_2.05.2026_г.,_12_21_44.png"
                alt="лого"
                style={{ width: '100px', objectFit: 'contain', filter: 'drop-shadow(0 2px 12px rgba(0,0,0,0.5))' }}
              />
            </div>

            <div className="inline-flex items-center gap-2 mb-6 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full w-fit" style={{ background: 'rgba(90,170,106,0.18)', border: '1px solid rgba(143,212,160,0.35)', color: '#8fd4a0' }}>
              <Flower2 className="w-3.5 h-3.5" />
              Дневник за осъзнатост
            </div>

            <h1 className="font-bold leading-tight mb-6 serif" style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', color: '#5aaa6a' }}>
              ГРАДИНАТА<br />
              <span style={{ color: '#8fd4a0' }}>НА МИСЛИТЕ</span>
            </h1>

            <p className="text-base md:text-lg italic mb-8 serif" style={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.7 }}>
              "Твоят дневен ритуал за спокойствие, яснота и вътрешна сила."
            </p>

            <div className="flex flex-col gap-3 mb-8">
              {[
                { icon: Heart, text: 'Намалява стреса и тревожността' },
                { icon: Sparkles, text: 'Повишава самооценността' },
                { icon: Leaf, text: 'Носи яснота, фокус и посока' },
                { icon: Moon, text: 'Създава връзка със себе си' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(90,170,106,0.22)' }}>
                    <Icon className="w-3 h-3" style={{ color: '#8fd4a0' }} />
                  </div>
                  <span className="text-sm" style={{ color: 'rgba(255,255,255,0.75)' }}>{text}</span>
                </div>
              ))}
            </div>

            <p className="text-xs italic mb-6 serif" style={{ color: '#8fd4a0' }}>
              "5 минути на ден са достатъчни, за да променят всичко."
            </p>

            <p className="text-xs tracking-widest uppercase" style={{ color: 'rgba(143,212,160,0.55)' }}>ЗАПОЧНИ СВОЯТА ПРОМЯНА ОЩЕ ДНЕС</p>
          </div>

          {/* Right — photo fills remaining space */}
          <div className="relative flex-1" style={{ minHeight: '500px' }}>
            <img
              src="/ChatGPT_Image_2.05.2026_г.,_16_14_50.png"
              alt="Лилия Даскалова"
              className="absolute inset-0 w-full h-full object-cover"
              style={{ objectPosition: 'center center' }}
            />
          </div>
        </div>
      </section>

      <FloralDivider />

      {/* ── ABOUT ME ── */}
      <section className="overflow-hidden" style={{ background: 'linear-gradient(160deg, #1a3325 0%, #0f2218 100%)' }}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-stretch">

          {/* Left — photo full height */}
          <div className="relative flex-shrink-0 scroll-animate" style={{ flex: '1 1 45%', minHeight: '500px' }}>
            <img
              src="/viber_image_2026-05-01_19-01-47-857.jpg"
              alt="Лилия Даскалова"
              className="absolute inset-0 w-full h-full object-cover"
              style={{ objectPosition: 'center 35%' }}
            />
            {/* Subtle right fade */}
            <div className="absolute inset-0 pointer-events-none" style={{
              background: 'linear-gradient(to left, rgba(247,252,249,0.55) 0%, transparent 25%)'
            }} />
          </div>

          {/* Right — text */}
          <div className="flex flex-col justify-center px-8 md:px-14 lg:px-16 py-16 scroll-animate" style={{ flex: '1 1 55%' }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase mb-5 w-fit rounded-full" style={{ background: 'rgba(90,170,106,0.18)', border: '1px solid rgba(143,212,160,0.35)', color: '#8fd4a0' }}>
              <Flower2 className="w-3.5 h-3.5" /> За мен
            </span>
            <h2 className="text-4xl md:text-5xl font-bold serif mb-6" style={{ color: '#8fd4a0' }}>Лилия Даскалова</h2>

            <p className="text-base leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.8 }}>
              Казвам се <strong style={{ color: '#8fd4a0' }}>Лилия Даскалова</strong> и съм психолог с опит в работата
              със стрес, тревожност и вътрешно напрежение. Вярвам, че всеки човек носи в себе си ресурсите
              за промяна — моята роля е да помогна да бъдат открити.
            </p>
            <p className="text-base leading-relaxed mb-8 italic serif" style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8 }}>
              "Градината на мислите" е мой подарък — практичен инструмент, с който можеш да работиш сам, всеки ден.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 pt-6" style={{ borderTop: '1px solid rgba(143,212,160,0.2)' }}>
              {[
                'Намаляване на стреса и тревожността',
                'Спиране на излишния шум в мислите',
                'По-дълбока връзка със себе си',
                'Осъзнатост и вътрешен баланс',
              ].map(item => (
                <div key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#5aaa6a' }} />
                  <span className="text-sm" style={{ color: 'rgba(255,255,255,0.72)' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      <FloralDivider />

      {/* ── SCIENCE ── */}
      <section className="px-6 py-20" style={{ background: 'linear-gradient(160deg, #0f2218 0%, #1a3325 100%)' }}>
        <div className="max-w-4xl mx-auto scroll-animate">
          <div className="text-center mb-4">
            <span className="chip-purple inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase mb-5">
              <Brain className="w-3.5 h-3.5" /> Науката говори
            </span>
            <h2 className="text-4xl md:text-5xl font-bold serif mb-4" style={{ color: '#8fd4a0' }}>Не вярвай на думите ни.</h2>
            <p className="text-xl italic serif mb-2" style={{ color: 'rgba(255,255,255,0.65)' }}>Вярвай на изследванията.</p>
          </div>

          {/* Pain intro */}
          <div className="p-8 mb-8 text-center rounded-3xl" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(143,212,160,0.18)' }}>
            <p className="text-lg leading-relaxed serif italic" style={{ color: 'rgba(255,255,255,0.72)', lineHeight: 1.9 }}>
              Ако се събуждаш уморен преди деня да е започнал, ако главата ти е пълна с мисли,
              но не знаеш откъде да тръгнеш — ако се чувстваш претоварен, разсеян и изгубен в собствения си живот —
              не си сам. И това <strong>не е слабост</strong>. Това е сигнал, че умът ти има нужда от пространство.
            </p>
          </div>

          {/* Research cards */}
          <div className="grid md:grid-cols-3 gap-5 mb-8">
            {[
              {
                icon: Brain,
                researcher: 'Д-р Джеймс Пенебейкър',
                uni: 'Университет на Тексас, 1997',
                title: 'Стрес и имунна система',
                desc: 'Изследване с над 200 участника показва, че хората, които пишат за тревожните си преживявания само 15–20 мин/ден в продължение на 4 дни, имат значително по-ниски нива на кортизол и по-силна имунна система.',
                stat: '–34% стрес',
                color: '#c8a0d8',
                bg: 'rgba(200,160,216,0.12)',
              },
              {
                icon: Sparkles,
                researcher: 'Д-р Карен Байер',
                uni: 'Харвардска медицинска школа, 2014',
                title: 'Скръб и загуба',
                desc: 'Хората преживяващи загуба на близък, които водят дневник структурирано в продължение на 6 седмици, съобщават за 40% по-бързо емоционално възстановяване и по-лесно намиране на смисъл в живота.',
                stat: '×2 по-бързо',
                color: '#5aaa6a',
                bg: 'rgba(90,170,106,0.12)',
              },
              {
                icon: BookOpen,
                researcher: 'Д-р Адам Грант & Д-р Джейн Даттон',
                uni: 'Wharton Business School, 2012',
                title: 'Фокус и продуктивност',
                desc: 'Участниците, пишещи ежедневно по 5 минути за целите и намеренията си, постигат с 42% повече от поставените задачи и съобщават за значително по-висока концентрация и чувство за контрол над деня.',
                stat: '+42% фокус',
                color: '#c8a0d8',
                bg: 'rgba(200,160,216,0.12)',
              },
            ].map(item => (
              <div key={item.title} className="p-6 flex flex-col gap-4 rounded-3xl" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(143,212,160,0.15)' }}>
                <div className="flex items-start justify-between gap-2">
                  <div className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: item.bg }}>
                    <item.icon className="w-5 h-5" style={{ color: item.color }} />
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full" style={{ background: item.bg, color: item.color }}>{item.stat}</span>
                </div>
                <div>
                  <h3 className="font-bold serif text-base mb-1" style={{ color: '#8fd4a0' }}>{item.title}</h3>
                  <p className="text-xs font-semibold mb-2 tracking-wide" style={{ color: item.color }}>{item.researcher}</p>
                  <p className="text-xs italic mb-3" style={{ color: 'rgba(143,212,160,0.6)' }}>{item.uni}</p>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.7 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Wider findings */}
          <div className="p-7 mb-6 rounded-3xl" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(143,212,160,0.15)' }}>
            <p className="text-sm font-bold uppercase tracking-widest mb-5" style={{ color: '#c8a0d8' }}>Допълнителни доказани ефекти</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { text: 'Намалява симптомите на тревожност и депресия (Smyth et al., 2008 — Journal of Clinical Psychology)', icon: CheckCircle2, color: '#5aaa6a' },
                { text: 'Подобрява качеството на съня при хора с претоварен ум (Harvey & Farrell, 2003 — Behaviour Research and Therapy)', icon: CheckCircle2, color: '#c8a0d8' },
                { text: 'Ускорява обработката на скръб и загуба, намалява руминацията (Pennebaker & Beall, 1986)', icon: CheckCircle2, color: '#5aaa6a' },
                { text: 'Подобрява ясността на мислите и вземането на решения (Klein & Boals, 2001 — Journal of Experimental Psychology)', icon: CheckCircle2, color: '#c8a0d8' },
              ].map(item => (
                <div key={item.text} className="flex items-start gap-3">
                  <item.icon className="w-4 h-4 flex-shrink-0 mt-1" style={{ color: item.color }} />
                  <span className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA nudge */}
          <div className="text-center rounded-3xl p-8" style={{ background: 'rgba(143,212,160,0.07)', border: '1.5px solid rgba(143,212,160,0.2)' }}>
            <p className="text-2xl font-bold serif mb-3" style={{ color: '#8fd4a0' }}>
              Науката е ясна. Единственото, което липсва, си ти.
            </p>
            <p className="text-base leading-relaxed serif italic mb-6" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Всяка сутрин, в която не отвориш дневника, е още един ден в шума.<br />
              5 минути могат да бъдат началото на всичко.
            </p>
          </div>
        </div>
      </section>

      <FloralDivider />

      {/* ── HOW IT WORKS ── */}
      <section className="px-6 py-16" style={{ background: 'linear-gradient(160deg, #1a3325 0%, #0f2218 100%)' }}>
        <div className="max-w-3xl mx-auto scroll-animate">
          <div className="text-center mb-10">
            <span className="chip-green inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase mb-4">
              <BookOpen className="w-3.5 h-3.5" /> Съдържание
            </span>
            <h2 className="text-4xl md:text-5xl font-bold serif" style={{ color: '#8fd4a0' }}>Как работи?</h2>
            <p className="text-base mt-3" style={{ color: 'rgba(255,255,255,0.6)' }}>Дневникът те води стъпка по стъпка — без да е нужен опит.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-5 mb-10">
            {[
              { title: 'Насочващи въпроси', desc: 'Разработени от психолог за по-дълбока себерефлексия', accent: '#c8a0d8', bg: 'rgba(200,160,216,0.14)' },
              { title: 'Кратки упражнения', desc: 'Практики, базирани на доказани терапевтични методи', accent: '#5aaa6a', bg: 'rgba(90,170,106,0.12)' },
              { title: 'Свободно писане', desc: 'Пространство за изразяване без ограничения', accent: '#c8a0d8', bg: 'rgba(200,160,216,0.14)' },
              { title: 'Ежедневна структура', desc: 'Сутрешни и вечерни рутини за трайна осъзнатост', accent: '#5aaa6a', bg: 'rgba(90,170,106,0.12)' },
            ].map(item => (
              <div key={item.title} className="p-6 flex gap-4 rounded-3xl" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(143,212,160,0.15)' }}>
                <div className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: item.bg }}>
                  <Flower2 className="w-5 h-5" style={{ color: item.accent }} />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 serif text-lg" style={{ color: '#8fd4a0' }}>{item.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)' }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          {/* Diary page previews — реални листа от дневника */}
          <div className="mb-10">
            <p className="text-center text-sm font-semibold tracking-widest uppercase mb-8" style={{ color: '#5aaa6a' }}>Реални листа от дневника</p>
            <div className="grid md:grid-cols-2 gap-8 items-start">

              {/* ── ДЕН 1 ── */}
              <div
                style={{
                  background: '#fffdf8',
                  border: '1.5px solid rgba(90,170,106,0.28)',
                  borderRadius: '20px',
                  boxShadow: '0 12px 48px rgba(46,125,50,0.13), 0 2px 12px rgba(0,0,0,0.07)',
                  fontFamily: 'Georgia, "Times New Roman", serif',
                  overflow: 'hidden',
                }}
              >
                {/* Цветна лента горе */}
                <div style={{ height: '6px', background: 'linear-gradient(90deg, #5aaa6a, #8fd4a0, #c8a0d8)' }} />
                <div className="px-8 py-8 md:px-12 md:py-10">
                  {/* Хедър */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #5aaa6a, #8fd4a0)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ color: 'white', fontWeight: 900, fontSize: '0.8rem' }}>1</span>
                      </div>
                      <div>
                        <p style={{ fontSize: '0.65rem', color: '#9abba2', letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 700 }}>Градината на мислите</p>
                        <p style={{ fontSize: '1.1rem', fontWeight: 900, color: '#1a2e1e', letterSpacing: '0.06em' }}>ДЕН 1</p>
                      </div>
                    </div>
                    <Leaf className="w-7 h-7" style={{ color: '#8fd4a0', opacity: 0.7 }} />
                  </div>

                  {/* Заглавие */}
                  <h3 style={{ fontSize: 'clamp(1.3rem, 3vw, 1.7rem)', fontWeight: 900, color: '#1a3d22', fontStyle: 'italic', marginBottom: '0.6rem', letterSpacing: '-0.01em' }}>
                    Автоматичните мисли
                  </h3>

                  {/* Основен текст */}
                  <p style={{ fontSize: '0.92rem', color: '#3d5a42', lineHeight: 1.8, marginBottom: '1.2rem' }}>
                    Автоматичните мисли често се промъкват незабелязано и оформят начина, по който реагираме. Те ни ограничават, без да ги забелязваме. Когато ги записваме, започваме да виждаме техните модели и влияния. Това ни дава шанс да избираме реакции, вместо да действаме автоматично.
                  </p>

                  {/* Защо да пишеш */}
                  <div style={{ background: 'rgba(90,170,106,0.08)', border: '1px solid rgba(90,170,106,0.22)', borderRadius: '12px', padding: '1rem 1.2rem', marginBottom: '1.2rem' }}>
                    <p style={{ fontSize: '0.78rem', fontWeight: 700, color: '#3d8a50', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Защо да пишеш</p>
                    <p style={{ fontSize: '0.88rem', color: '#3d5a42', lineHeight: 1.75 }}>
                      Писането създава дистанция между теб и мисълта, позволявайки да я видиш по-обективно. Позволява ти да спреш автоматичния поток на мисли и за първи път да ги видиш отвън. Когато мисълта е на хартия, тя вече не е „ти", а нещо, което можеш да разгледаш, поставиш под съмнение и прецениш.
                    </p>
                  </div>

                  {/* Цел */}
                  <div className="flex items-start gap-2 mb-4">
                    <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#c8a0d8', letterSpacing: '0.14em', textTransform: 'uppercase', marginTop: '2px', flexShrink: 0 }}>Цел:</span>
                    <p style={{ fontSize: '0.88rem', color: '#3d5a42' }}>Осъзнаване и оспорване на автоматични убеждения.</p>
                  </div>

                  {/* Въпрос */}
                  <div style={{ background: 'rgba(200,160,216,0.12)', border: '1.5px solid rgba(200,160,216,0.3)', borderRadius: '12px', padding: '1rem 1.2rem', marginBottom: '1.4rem' }}>
                    <p style={{ fontSize: '0.72rem', fontWeight: 800, color: '#8050a8', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Въпрос</p>
                    <p style={{ fontSize: '0.95rem', color: '#2a3d2e', lineHeight: 1.65, fontStyle: 'italic' }}>
                      Коя мисъл или убеждение днес ме ограничи и как мога да проверя дали е истина?
                    </p>
                  </div>

                  {/* Редове за писане */}
                  <div style={{ marginBottom: '1.5rem' }}>
                    {[...Array(10)].map((_, i) => (
                      <div key={i} style={{ height: '32px', borderBottom: '1.5px solid rgba(90,170,106,0.35)' }} />
                    ))}
                  </div>

                  {/* Техника */}
                  <div style={{ borderTop: '1.5px solid rgba(90,170,106,0.25)', paddingTop: '1rem', marginBottom: '1rem' }}>
                    <p style={{ fontSize: '0.72rem', fontWeight: 800, color: '#3d8a50', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Техника</p>
                    <p style={{ fontSize: '0.88rem', color: '#4a6050', lineHeight: 1.7 }}>
                      Наблюдавай автоматичната мисъл, запиши я на хартия, разгледай я като външен наблюдател и потърси доказателства за и против нея.
                    </p>
                  </div>

                  {/* Мотивация */}
                  <div style={{ background: 'linear-gradient(135deg, rgba(90,170,106,0.1), rgba(200,160,216,0.1))', borderRadius: '12px', padding: '1rem 1.2rem', textAlign: 'center' }}>
                    <p style={{ fontSize: '0.72rem', fontWeight: 800, color: '#5aaa6a', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Мотивация за деня</p>
                    <p style={{ fontSize: '0.95rem', color: '#2a3d2e', fontStyle: 'italic', lineHeight: 1.6 }}>
                      "Всеки записан ред е малка победа. Даваш си шанс да чуваш себе си по-добре."
                    </p>
                  </div>
                </div>
                <div style={{ height: '6px', background: 'linear-gradient(90deg, #c8a0d8, #8fd4a0, #5aaa6a)' }} />
              </div>

              {/* ── ДЕН 2 ── */}
              <div
                style={{
                  background: '#fdf8ff',
                  border: '1.5px solid rgba(200,160,216,0.35)',
                  borderRadius: '20px',
                  boxShadow: '0 12px 48px rgba(200,160,216,0.18), 0 2px 12px rgba(0,0,0,0.07)',
                  fontFamily: 'Georgia, "Times New Roman", serif',
                  overflow: 'hidden',
                }}
              >
                <div style={{ height: '6px', background: 'linear-gradient(90deg, #c8a0d8, #ddc0ea, #5aaa6a)' }} />
                <div className="px-8 py-8 md:px-12 md:py-10">
                  {/* Хедър */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #c8a0d8, #ddc0ea)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ color: 'white', fontWeight: 900, fontSize: '0.8rem' }}>2</span>
                      </div>
                      <div>
                        <p style={{ fontSize: '0.65rem', color: '#b090cc', letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 700 }}>Градината на мислите</p>
                        <p style={{ fontSize: '1.1rem', fontWeight: 900, color: '#1a2e1e', letterSpacing: '0.06em' }}>ДЕН 2</p>
                      </div>
                    </div>
                    <Flower2 className="w-7 h-7" style={{ color: '#ddc0ea', opacity: 0.8 }} />
                  </div>

                  {/* Заглавие */}
                  <h3 style={{ fontSize: 'clamp(1.3rem, 3vw, 1.7rem)', fontWeight: 900, color: '#2a1840', fontStyle: 'italic', marginBottom: '0.6rem', letterSpacing: '-0.01em' }}>
                    Вътрешният критик
                  </h3>

                  {/* Основен текст */}
                  <p style={{ fontSize: '0.92rem', color: '#3d2a50', lineHeight: 1.8, marginBottom: '1.2rem' }}>
                    Вътрешният критик може тихо да ни ограничава и да внушава съмнение. Когато го изведем на хартия, губи властта си и ставаме по-съзнателни за мислите си. Това позволява да разграничим реалността от интерпретацията. Практиката укрепва способността ни да избираме подкрепящи мисли.
                  </p>

                  {/* Защо да пишеш */}
                  <div style={{ background: 'rgba(200,160,216,0.1)', border: '1px solid rgba(200,160,216,0.28)', borderRadius: '12px', padding: '1rem 1.2rem', marginBottom: '1.2rem' }}>
                    <p style={{ fontSize: '0.78rem', fontWeight: 700, color: '#8050a8', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Защо да пишеш</p>
                    <p style={{ fontSize: '0.88rem', color: '#3d2a50', lineHeight: 1.75 }}>
                      Вътрешният критик подкопава увереността и води до самосаботаж. Когато запишеш вътрешния си диалог, спираш да бъдеш жертва на гласа в главата си и започваш да го наблюдаваш. Писането превръща самокритиката от абсолютна истина в мнение, което може да бъде коригирано, смекчено или заменено.
                    </p>
                    <p style={{ fontSize: '0.88rem', color: '#8050a8', lineHeight: 1.6, marginTop: '0.5rem', fontStyle: 'italic' }}>
                      Когато го запишеш, той губи силата си.
                    </p>
                  </div>

                  {/* Въпрос */}
                  <div style={{ background: 'rgba(200,160,216,0.13)', border: '1.5px solid rgba(200,160,216,0.35)', borderRadius: '12px', padding: '1rem 1.2rem', marginBottom: '0.8rem' }}>
                    <p style={{ fontSize: '0.72rem', fontWeight: 800, color: '#8050a8', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Въпрос</p>
                    <p style={{ fontSize: '0.95rem', color: '#2a3d2e', lineHeight: 1.65, fontStyle: 'italic' }}>
                      Какъв вътрешен диалог днес ме караше да се откажа?
                    </p>
                  </div>

                  {/* Цел */}
                  <div className="flex items-start gap-2 mb-4">
                    <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#5aaa6a', letterSpacing: '0.14em', textTransform: 'uppercase', marginTop: '2px', flexShrink: 0 }}>Цел (КПТ):</span>
                    <p style={{ fontSize: '0.88rem', color: '#3d5a42' }}>Замяна на критичните мисли с по-реалистични.</p>
                  </div>

                  {/* Редове за писане */}
                  <div style={{ marginBottom: '1.5rem' }}>
                    {[...Array(10)].map((_, i) => (
                      <div key={i} style={{ height: '32px', borderBottom: '1.5px solid rgba(200,160,216,0.4)' }} />
                    ))}
                  </div>

                  {/* Техника */}
                  <div style={{ borderTop: '1.5px solid rgba(200,160,216,0.28)', paddingTop: '1rem', marginBottom: '1rem' }}>
                    <p style={{ fontSize: '0.72rem', fontWeight: 800, color: '#8050a8', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Техника</p>
                    <p style={{ fontSize: '0.88rem', color: '#3d2a50', lineHeight: 1.7 }}>
                      Запиши критичния вътрешен диалог на хартия. Преобразувай го в по-обективни и подкрепящи мисли.
                    </p>
                  </div>

                  {/* Мотивация */}
                  <div style={{ background: 'linear-gradient(135deg, rgba(200,160,216,0.14), rgba(90,170,106,0.1))', borderRadius: '12px', padding: '1rem 1.2rem', textAlign: 'center' }}>
                    <p style={{ fontSize: '0.72rem', fontWeight: 800, color: '#c8a0d8', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Мотивация за деня</p>
                    <p style={{ fontSize: '0.95rem', color: '#2a3d2e', fontStyle: 'italic', lineHeight: 1.6 }}>
                      "Не се страхувай да погледнеш мислите си — всяка е карта към свободата ти."
                    </p>
                  </div>
                </div>
                <div style={{ height: '6px', background: 'linear-gradient(90deg, #5aaa6a, #ddc0ea, #c8a0d8)' }} />
              </div>

            </div>
          </div>

          <div className="text-center rounded-3xl p-8" style={{ background: 'rgba(143,212,160,0.07)', border: '1.5px solid rgba(143,212,160,0.2)' }}>
            <p className="text-xl italic serif font-medium" style={{ color: 'rgba(255,255,255,0.72)' }}>
              "Не е нужно да знаеш как да пишеш — просто следваш процеса."
            </p>
          </div>
        </div>
      </section>

      <FloralDivider />

      {/* ── TESTIMONIALS ── */}
      <section className="px-6 py-16" style={{ background: 'linear-gradient(160deg, #0f2218 0%, #1a3325 100%)' }}>
        <div className="max-w-3xl mx-auto scroll-animate">
          <div className="text-center mb-10">
            <span className="chip-purple inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase mb-4">
              <Star className="w-3.5 h-3.5" /> Отзиви
            </span>
            <h2 className="text-4xl md:text-5xl font-bold serif" style={{ color: '#8fd4a0' }}>Какво споделят читателите</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                text: '"Още след първата седмица усетих спокойствие, което не бях изпитвала от години."',
                name: 'Мария К.',
                img: '/ревюта/19062752625_88fa8d9b68_z.jpg',
              },
              {
                text: '"Помогна ми да подредя мислите си и да разбера какво наистина чувствам."',
                name: 'Десислава П.',
                img: '/ревюта/5331502271_25bd1459a5_z.jpg',
              },
              {
                text: '"Лесен за използване, но изключително дълбок като ефект."',
                name: 'Елена М.',
                img: '/ревюта/images_(1).jfif',
              },
            ].map(review => (
              <div key={review.name} className="overflow-hidden flex flex-col rounded-3xl" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(143,212,160,0.15)' }}>
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={review.img}
                    alt={review.name}
                    className="w-full h-full object-cover object-top"
                    style={{ filter: 'brightness(0.92) saturate(1.1)' }}
                  />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 50%, rgba(15,34,24,0.95) 100%)' }} />
                  <div className="absolute bottom-3 left-4 flex gap-1">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}
                  </div>
                </div>
                <div className="p-5 flex flex-col gap-3 flex-1">
                  <p className="italic leading-relaxed flex-1 serif text-base" style={{ color: 'rgba(255,255,255,0.72)' }}>{review.text}</p>
                  <div className="flex items-center gap-2 pt-1" style={{ borderTop: '1px solid rgba(143,212,160,0.2)' }}>
                    <div className="petal-dot" />
                    <p className="text-xs font-semibold tracking-wide" style={{ color: '#c8a0d8' }}>— {review.name}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FloralDivider />

      {/* ── ГАРАНЦИЯ ── */}
      <section className="px-6 py-16" style={{ background: 'linear-gradient(160deg, #1a3325 0%, #0f2218 100%)' }}>
        <div className="max-w-2xl mx-auto scroll-animate">
          <div
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '2px solid rgba(143,212,160,0.25)',
              borderRadius: '28px',
              boxShadow: '0 16px 56px rgba(0,0,0,0.3)',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            {/* Зелена лента горе */}
            <div style={{ height: '6px', background: 'linear-gradient(90deg, #2e7d32, #5aaa6a, #8fd4a0)' }} />

            <div className="px-8 py-10 md:px-14 md:py-12 text-center">
              {/* Икона-медал */}
              <div
                className="mx-auto mb-6 flex items-center justify-center"
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #2e7d32, #5aaa6a)',
                  boxShadow: '0 8px 28px rgba(46,125,50,0.32)',
                }}
              >
                <ShieldCheck className="w-10 h-10 text-white" />
              </div>

              {/* Заглавие */}
              <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: '#5aaa6a' }}>
                180-дневна гаранция
              </p>
              <h2 className="text-3xl md:text-4xl font-bold serif mb-5" style={{ color: '#8fd4a0' }}>
                Нулев риск за теб
              </h2>

              {/* Основен текст */}
              <p className="text-base leading-relaxed mb-6 serif" style={{ color: 'rgba(255,255,255,0.72)' }}>
                Поръчвайки книгата днес, ти не поемаш никакъв риск. В рамките на <strong>180 дни</strong> можеш да върнеш книгата безплатно и да получиш всичките си пари до стотинка обратно.
              </p>

              {/* Контакти за връщане */}
              <div
                className="flex flex-col sm:flex-row gap-4 justify-center mb-7"
              >
                <a
                  href="tel:0886355460"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 font-semibold text-sm rounded-full transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
                  style={{ background: 'rgba(90,170,106,0.18)', color: '#8fd4a0', border: '1.5px solid rgba(143,212,160,0.35)' }}
                >
                  <Phone className="w-4 h-4" /> 0886 355 460
                </a>
                <a
                  href="mailto:support@onlinebusiness.bg"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 font-semibold text-sm rounded-full transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
                  style={{ background: 'rgba(90,170,106,0.18)', color: '#8fd4a0', border: '1.5px solid rgba(143,212,160,0.35)' }}
                >
                  <Mail className="w-4 h-4" /> support@onlinebusiness.bg
                </a>
              </div>

              {/* Цитат */}
              <div
                style={{
                  background: 'rgba(143,212,160,0.08)',
                  border: '1px solid rgba(143,212,160,0.22)',
                  borderRadius: '16px',
                  padding: '1rem 1.4rem',
                }}
              >
                <p className="text-base italic serif font-medium" style={{ color: 'rgba(255,255,255,0.8)' }}>
                  "Целият риск е в мен! Дотолкова вярвам, че книгата ще ти бъде полезна, че мога да дам толкова силна гаранция!"
                </p>
              </div>
            </div>

            {/* Зелена лента долу */}
            <div style={{ height: '6px', background: 'linear-gradient(90deg, #8fd4a0, #5aaa6a, #2e7d32)' }} />
          </div>
        </div>
      </section>

      <FloralDivider />

      {/* ── LEAD MAGNET ── */}
      <section className="px-6 py-16" style={{ background: 'linear-gradient(160deg, #0f2218 0%, #1a3325 100%)' }}>
        <div className="max-w-lg mx-auto scroll-animate text-center">
          <div className="p-8 md:p-12 rounded-3xl" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(143,212,160,0.18)' }}>
            <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: 'rgba(200,160,216,0.15)' }}>
              <Flower2 className="w-7 h-7" style={{ color: '#c8a0d8' }} />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3 serif" style={{ color: '#8fd4a0' }}>
              Безплатни практики за осъзнатост
            </h2>
            <p className="mb-8 leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)' }}>
              Остави имейла си и ще ти изпратя безплатни упражнения, с които можеш да започнеш още днес.
            </p>
            <LeadForm />
          </div>
        </div>
      </section>

      <FloralDivider />

      {/* ── ORDER ── */}
      <section ref={orderRef} className="px-6 py-16" style={{ background: 'linear-gradient(160deg, #1a3325 0%, #0f2218 100%)' }}>
        <div className="max-w-3xl mx-auto scroll-animate">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-3 rounded-2xl px-6 py-3 mb-6" style={{ background: 'rgba(200,160,216,0.12)', border: '1.5px solid rgba(200,160,216,0.25)' }}>
              <Sparkles className="w-4 h-4" style={{ color: '#c8a0d8' }} />
              <p className="font-bold serif text-lg" style={{ color: '#c8a0d8' }}>САМО СЕГА: ВТОРИ БРОЙ НА ПОЛОВИН ЦЕНА</p>
              <Sparkles className="w-4 h-4" style={{ color: '#5aaa6a' }} />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold serif" style={{ color: '#8fd4a0' }}>Поръчай своя екземпляр</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-8 flex flex-col items-center text-center gap-5 rounded-3xl" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(143,212,160,0.18)' }}>
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(90,170,106,0.18)' }}>
                <Phone className="w-8 h-8" style={{ color: '#5aaa6a' }} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1.5 serif" style={{ color: '#8fd4a0' }}>Поръчай по телефон</h3>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>Обади се и ще те обслужим веднага</p>
              </div>
              <a href="tel:+359888000000" className="btn-forest w-full py-4 text-base inline-block text-center">
                Обади се сега
              </a>
            </div>
            <div className="p-8 rounded-3xl" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(143,212,160,0.18)' }}>
              <h3 className="text-xl font-bold text-center mb-1.5 serif" style={{ color: '#8fd4a0' }}>Поръчай онлайн</h3>
              <p className="text-sm text-center mb-6" style={{ color: 'rgba(255,255,255,0.6)' }}>Попълни формата и ще се свържем с теб</p>
              <OrderForm />
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="relative px-6 py-16 text-white overflow-hidden" style={{ background: 'linear-gradient(160deg, #0f2218 0%, #1a3325 100%)' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 20% 50%, rgba(90,170,106,0.18), transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(143,212,160,0.12), transparent 60%)' }} />
        <div className="max-w-2xl mx-auto scroll-animate text-center relative z-10">
          <div className="flex justify-center gap-4 mb-6">
            <Flower2 className="w-8 h-8" style={{ color: '#c8a0d8' }} />
            <Leaf className="w-7 h-7 mt-1" style={{ color: '#8fd4a0' }} />
            <Flower2 className="w-8 h-8" style={{ color: '#c8a0d8' }} />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 serif" style={{ color: '#8fd4a0' }}>
            САМО СЕГА: ВТОРИ БРОЙ НА ПОЛОВИН ЦЕНА
          </h2>
          <p className="mb-8 text-base" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Поръчай "Градината на мислите" и получи втори екземпляр на половин цена — за подарък на приятел.
          </p>
          <button onClick={scrollToOrder} className="btn-regal inline-flex items-center gap-2 px-12 py-5 text-base active:scale-[0.98]">
            Поръчай сега
            <ChevronDown className="w-4 h-4" />
          </button>
          <p className="text-xs mt-5 tracking-widest uppercase" style={{ color: 'rgba(143,212,160,0.5)' }}>
            ТИ СИ ВАЖНА. ТВОИТЕ МИСЛИ СА ВАЖНИ.
          </p>
        </div>
      </section>

      <footer className="py-8 px-6 text-center text-sm" style={{ background: '#091610' }}>
        <div className="flex items-center justify-center gap-3 mb-2">
          <Flower2 className="w-4 h-4" style={{ color: '#c8a0d8' }} />
          <span className="font-semibold tracking-wide" style={{ color: '#c9a0dc' }}>Градината на мислите</span>
          <Leaf className="w-4 h-4" style={{ color: '#66bb6a' }} />
        </div>
        <p style={{ color: 'rgba(209,196,233,0.5)' }}>Дневник за осъзнатост · Лилия Даскалова &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
