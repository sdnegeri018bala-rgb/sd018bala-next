
import { useEffect, useState } from 'react';
function useLocalState(key, init){
  const [s,setS]=useState(()=>{ try{ const r = localStorage.getItem(key); return r? JSON.parse(r): init;}catch{return init;} });
  useEffect(()=>{ try{ localStorage.setItem(key, JSON.stringify(s)); }catch{} },[key,s]);
  return [s,setS];
}
export default function AdminDemo({ onClose }){
  const [teachers,setTeachers] = useLocalState('sd018_teachers', [{id:1,name:'Ibu Ani',role:'Guru Kelas 1'}]);
  const [attendance,setAttendance] = useLocalState('sd018_att', {});
  const [date,setDate] = useLocalState('sd018_date', new Date().toISOString().slice(0,10));
  function addTeacher(){ const name = prompt('Nama guru:'); if(!name) return; setTeachers([...teachers,{id:Date.now(),name,role:'Guru'}]); }
  function togglePresent(id){
    const list = attendance[date] || [];
    const exists = list.find(x=>x.teacherId===id);
    let updated;
    if(exists) updated = list.map(x=> x.teacherId===id? {...x, status: x.status==='present'?'absent':'present'} : x);
    else updated = [...list, {teacherId:id, status:'present'}];
    setAttendance({...attendance, [date]: updated});
  }
  function exportCSV(){
    const rows=[['Tanggal','Nama','Status']];
    Object.keys(attendance).forEach(d=> (attendance[d]||[]).forEach(row=>{
      const t = teachers.find(tt=>tt.id===row.teacherId);
      rows.push([d, t? t.name : 'Unknown', row.status]);
    }));
    const csv = rows.map(r=> r.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(',')).join('\n');
    const blob = new Blob([csv],{type:'text/csv'}); const url = URL.createObjectURL(blob);
    const a=document.createElement('a'); a.href=url; a.download='attendance.csv'; a.click(); URL.revokeObjectURL(url);
  }
  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-start justify-center p-6">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl overflow-auto max-h-[90vh]">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="font-semibold text-sky-700">Admin Demo</h3>
          <button onClick={onClose} className="px-3 py-1 rounded border">Tutup</button>
        </div>
        <div className="p-4 grid md:grid-cols-2 gap-4">
          <div>
            <div className="flex items-center justify-between"><h4 className="font-medium">Guru & Tenaga Kependidikan</h4><button onClick={addTeacher} className="px-3 py-1 rounded bg-sky-600 text-white">Tambah</button></div>
            <ul className="mt-3 space-y-2">
              {teachers.map(t=> <li key={t.id} className="bg-sky-50 p-2 rounded flex items-center justify-between"><div><div className="font-medium">{t.name}</div><div className="text-xs text-gray-500">{t.role}</div></div></li>)}
            </ul>
          </div>
          <div>
            <div className="flex items-center justify-between"><h4 className="font-medium">Absensi Online</h4><div className="text-xs text-gray-500">Demo: disimpan di local</div></div>
            <div className="mt-2"><input type="date" value={date} onChange={e=>setDate(e.target.value)} className="rounded border px-2 py-1" /></div>
            <ul className="mt-3 space-y-2">
              {teachers.map(t=>{
                const rec = (attendance[date]||[]).find(a=>a.teacherId===t.id);
                const status = rec? rec.status : 'absent';
                return <li key={t.id} className="bg-white p-2 rounded shadow-sm flex items-center justify-between"><div><div className="font-medium">{t.name}</div></div><div className="flex items-center gap-2"><div className={`px-3 py-1 rounded ${status==='present'?'bg-green-100 text-green-700':'bg-red-50 text-red-700'}`}>{status}</div><button onClick={()=>togglePresent(t.id)} className="px-2 py-1 rounded border">Toggle</button></div></li>
              })}
            </ul>
            <div className="mt-3 flex gap-2"><button onClick={exportCSV} className="px-3 py-1 rounded bg-sky-600 text-white">Export CSV</button></div>
          </div>
        </div>
      </div>
    </div>
  )
}
