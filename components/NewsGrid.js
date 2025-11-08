
const sample = [
  { id:1, title:'Kelulusan Tahun Ajaran 2024/2025', date:'2025-06-14', excerpt:'Selamat kepada seluruh peserta didik.' },
  { id:2, title:'Penerimaan Siswa Baru', date:'2025-04-01', excerpt:'Pendaftaran dibuka mulai 1 April.' },
  { id:3, title:'Gotong Royong Sekolah', date:'2025-09-10', excerpt:'Ayo bergabung dalam kegiatan.' },
];
export default function NewsGrid(){
  return (
    <section id="news" className="py-12 bg-sky-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-xl font-semibold text-sky-700">Berita Terbaru</h2>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sample.map(n=>(
            <article key={n.id} className="bg-white p-4 rounded shadow-sm">
              <div className="h-36 bg-gray-100 rounded flex items-center justify-center text-gray-400">Gambar</div>
              <h3 className="font-semibold text-sky-800 mt-3">{n.title}</h3>
              <div className="text-xs text-gray-500">{new Date(n.date).toLocaleDateString('id-ID')}</div>
              <p className="text-sm text-gray-700 mt-2">{n.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
