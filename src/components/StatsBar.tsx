
export default function StatsBar({items}:{items:{label:string;value:string;sub:string}[]}){
 return <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">{items.map(i=><div key={i.label} className="card"><p className="text-xs font-bold uppercase tracking-wide text-[#8a6d5c]">{i.label}</p><p className="mt-1 text-2xl font-black text-[#172333]">{i.value}</p><p className="text-xs text-gray-500">{i.sub}</p></div>)}</section>}
