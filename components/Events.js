
const events = [
  { id:1, title:'Upacara Kemerdekaan', date:'2025-08-17' },
  { id:2, title:'Pentas Seni', date:'2025-10-12' },
];
export default function Events(){
  return (
    <section id="events" className="py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-xl font-semibold text-sky-700">Agenda Sekolah</h2>
        <ul className="mt-4 space-y-3">
          {events.map(e=>(
            <li key={e.id} className="bg-white p-3 rounded shadow-sm flex justify-between items-center">
              <div>
                <div className="font-medium">{e.title}</div>
                <div className="text-xs text-gray-500">{new Date(e.date).toLocaleDateString('id-ID')}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
