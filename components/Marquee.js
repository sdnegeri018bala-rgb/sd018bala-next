
export default function Marquee({ items=[] }){
  return (
    <div className="bg-sky-100 border-b border-sky-200 overflow-hidden">
      <div className="py-2 whitespace-nowrap animate-marquee">
        {items.map((it,i)=> <span key={i} className="mx-6">📢 {it}</span>)}
      </div>
      <style>{`@keyframes marquee{0%{transform:translateX(0%);}100%{transform:translateX(-50%);} } .animate-marquee{display:inline-block; animation:marquee 18s linear infinite;}`}</style>
    </div>
  )
}
