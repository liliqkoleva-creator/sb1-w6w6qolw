import { useState } from 'react';
import { supabase } from '../lib/supabase';

export default function OrderForm() {
  const [form, setForm] = useState({ name: '', phone: '', email: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    const { error } = await supabase.from('orders').insert([form]);
    if (error) {
      setStatus('error');
    } else {
      setStatus('success');
      setForm({ name: '', phone: '', email: '' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input type="text" name="name" placeholder="Вашето име" value={form.name} onChange={handleChange} required className="w-full px-4 py-3 transition" />
      <input type="tel" name="phone" placeholder="Телефон" value={form.phone} onChange={handleChange} required className="w-full px-4 py-3 transition" />
      <input type="email" name="email" placeholder="Имейл адрес" value={form.email} onChange={handleChange} required className="w-full px-4 py-3 transition" />
      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full py-4 text-white font-semibold text-base active:scale-[0.98] transition-all duration-200"
        style={{
          background: status === 'loading' ? 'rgba(139,47,201,0.5)' : 'linear-gradient(135deg, #8b2fc9, #6b1fa8)',
          borderRadius: '60px',
          boxShadow: '0 6px 24px rgba(107,31,168,0.4)',
          letterSpacing: '0.04em',
        }}
      >
        {status === 'loading' ? 'Изпращане...' : 'Поръчай сега'}
      </button>
      {status === 'success' && <p className="text-center font-medium text-sm" style={{ color: '#2e7d32' }}>Поръчката е получена! Ще се свържем с вас скоро.</p>}
      {status === 'error' && <p className="text-center font-medium text-sm" style={{ color: '#c62828' }}>Грешка. Моля, опитайте отново.</p>}
    </form>
  );
}
