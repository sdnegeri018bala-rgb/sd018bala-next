
import React, { useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import NewsGrid from '../components/NewsGrid';
import Events from '../components/Events';
import Contact from '../components/Contact';
import AdminDemo from '../components/AdminDemo';

export default function Home() {
  const [showAdmin, setShowAdmin] = useState(false);
  return (
    <div className="min-h-screen">
      <Header onOpenAdmin={()=>setShowAdmin(true)} />
      <main>
        <Hero />
        <NewsGrid />
        <Events />
        <Contact />
      </main>
      {showAdmin && <AdminDemo onClose={()=>setShowAdmin(false)} />}
    </div>
  )
}
