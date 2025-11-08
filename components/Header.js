
import React from 'react';
import Marquee from './Marquee';
const site = {
  name: 'SD NEGERI 018 BALA',
  tagline: 'Mendidik Generasi Ceria & Berakhlak',
  logo: '/tutwuri.jpg'
};
export default function Header({ onOpenAdmin }) {
  return (
    <header className="sticky top-0 z-50">
      <Marquee items={[
        'Pendaftaran Siswa Baru dibuka',
        'Ujian Tengah Semester dimulai 12 Oktober 2025',
        'Jaga protokol kesehatan di sekolah'
      ]} />
      <div className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={site.logo} alt="logo" className="w-10 h-10 rounded-full object-cover"/>
            <div>
              <div className="text-sky-700 font-bold">{site.name}</div>
              <div className="text-xs text-gray-500">{site.tagline}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a href="#news" className="text-sky-700">Berita</a>
            <a href="#events" className="text-sky-700">Agenda</a>
            <button onClick={onOpenAdmin} className="px-3 py-1 rounded bg-sky-600 text-white">Admin</button>
          </div>
        </div>
      </div>
    </header>
  )
}
