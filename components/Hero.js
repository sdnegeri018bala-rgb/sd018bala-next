
export default function Hero(){
  return (
    <section className="relative">
      <div className="h-64 sm:h-96 bg-cover bg-center" style={{backgroundImage: `url('/latar.jpg')`}}>
        <div className="h-full w-full bg-gradient-to-b from-transparent to-sky-900/30"></div>
      </div>
      <div className="max-w-6xl mx-auto -mt-32 px-4">
        <div className="bg-white/95 rounded-xl shadow-lg p-6 flex gap-6 items-center">
          <img src="/nmsekolah.png" alt="banner" className="w-64 object-contain"/>
          <div>
            <h1 className="text-2xl font-bold text-sky-700">SD NEGERI 018 BALA</h1>
            <p className="text-gray-700 mt-2">Mendidik Generasi Ceria & Berakhlak</p>
            <div className="mt-4 flex gap-3">
              <a href="#admissions" className="px-4 py-2 rounded bg-sky-600 text-white">Daftar</a>
              <a href="#contact" className="px-4 py-2 rounded border">Kontak</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
