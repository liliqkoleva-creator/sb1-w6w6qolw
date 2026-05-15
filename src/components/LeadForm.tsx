import { useState } from 'react';
import { supabase } from '../lib/supabase';

export default function LeadForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    const { error } = await supabase.from('leads').insert([{ email }]);
    if (error) {
      setStatus('error');
    } else {
      setStatus('success');
      setEmail('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
      <input type="email" placeholder="Вашият имейл адрес" value={email} onChange={e => setEmail(e.target.value)} required className="flex-1 px-4 py-3 transition" />
      <button
        type="submit"
        disabled={status === 'loading'}
        className="px-6 py-3 text-white font-semibold active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
        style={{
          background: status === 'loading' ? 'rgba(46,125,50,0.5)' : 'linear-gradient(135deg, #2e7d32, #1b5e20)',
          borderRadius: '60px',
          boxShadow: '0 6px 20px rgba(30,94,32,0.35)',
          letterSpacing: '0.04em',
        }}
      >
        {status === 'loading' ? 'Изпращане...' : 'Изпрати ми практиките'}
      </button>
      {status === 'success' && <p className="text-center font-medium text-sm w-full" style={{ color: '#1b5e20' }}>Записахте се успешно!</p>}
      {status === 'error' && <p className="text-center font-medium text-sm w-full" style={{ color: '#c62828' }}>Грешка. Моля, опитайте отново.</p>}
    </form>
  );
}
