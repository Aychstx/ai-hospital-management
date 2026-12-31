
import {useState} from 'react';import type {Medicine} from '../lib/types';import {money} from '../lib/hospital';
export default function PharmacyPanel({items,setItems}:{items:Medicine[];setItems:(m:Medicine[])=>void}){
 const [q,setQ]=useState('');const list=items.filter(m=>m.name.toLowerCase().includes(q.toLowerCase()));
 return <section className="card"><div className="mb-3 flex flex-wrap gap-2"><h2 className="text-xl font-black text-[#172333]">Pharmacy inventory</h2><input className="input ml-auto max-w-xs" placeholder="Search medicine" value={q} onChange={e=>setQ(e.target.value)}/></div>
 <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">{list.map(m=><div key={m.id} className="rounded-2xl bg-[#f8ede5] p-4"><b>{m.name}</b><p className="text-sm text-gray-500">Expiry {m.expiry}</p>
 <p className="mt-2">Stock <b className={m.stock<50?'text-red-600':''}>{m.stock}</b>{m.stock<50?' · Low stock':''}</p><p>Price <b>{money(m.price)}</b></p>
 <div className="mt-3 flex gap-2"><button className="btn-soft flex-1" onClick={()=>setItems(items.map(x=>x.id===m.id?{...x,stock:Math.max(0,x.stock-1)}:x))}>Dispense -1</button>
 <button className="btn-soft flex-1" onClick={()=>setItems(items.map(x=>x.id===m.id?{...x,stock:x.stock+50}:x))}>Restock +50</button></div></div>)}</div></section>}
