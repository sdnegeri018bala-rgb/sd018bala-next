
import { useState } from 'react';
export default function Contact(){
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [message,setMessage]=useState(''); const [status,setStatus]=useState(null);
  async function submit(e){
    e.preventDefault();
    setStatus('sending');
    try{
      const res = await fetch('/api/contact',{method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({name,email,message})});
      if(res.ok){ setStatus('sent'); setName(''); setEmail(''); setMessage(''); }
      else setStatus('error');
    }catch(err){ setStatus('error'); }
  }
  return (
    <section id="contact" className="py-12 bg-sky-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-xl font-semibold text-sky-700">Kontak & Bantuan</h2>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded shadow-sm">
            <div className="font-medium">Alamat</div>
            <div className="text-sm text-gray-600 mt-2">Jl. Poros Sayoang Desa Mombi, Kec. Alu, Kab. Polewali Mandar</div>
          </div>
          <form onSubmit={submit} className="bg-white p-4 rounded shadow-sm">
            <label className="text-sm font-medium">Nama</label>
            <input value={name} onChange={e=>setName(e.target.value)} required className="mt-1 block w-full rounded border px-3 py-2" />
            <label className="text-sm font-medium mt-3">Email</label>
            <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required className="mt-1 block w-full rounded border px-3 py-2" />
            <label className="text-sm font-medium mt-3">Pesan</label>
            <textarea value={message} onChange={e=>setMessage(e.target.value)} required className="mt-1 block w-full rounded border px-3 py-2" rows={4} />
            <div className="mt-3 flex items-center gap-3">
              <button type="submit" className="px-4 py-2 rounded bg-sky-600 text-white">Kirim</button>
              {status==='sending' && <div className="text-sm text-gray-500">Mengirim...</div>}
              {status==='sent' && <div className="text-sm text-green-600">Terkirim. Terima kasih!</div>}
              {status==='error' && <div className="text-sm text-red-600">Gagal mengirim.</div>}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
