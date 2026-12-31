
import type {Ward} from '../lib/types';import {occupancy} from '../lib/hospital';
export default function WardsPanel({wards,setWards}:{wards:Ward[];setWards:(w:Ward[])=>void}){
 return <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{wards.map(w=>{const pct=occupancy(w.occupied,w.beds);return <div key={w.id} className="card"><h3 className="font-black text-[#172333]">{w.name}</h3><p className="text-sm text-gray-500">{w.type}</p>
 <p className="mt-3 text-3xl font-black">{w.occupied}<span className="text-base text-gray-400"> / {w.beds} beds</span></p>
 <div className="mt-2 h-3 overflow-hidden rounded-full bg-[#f8ede5]"><div className="h-full bg-[#172333]" style={{width:pct+'%'}}/></div><p className="mt-1 text-xs font-bold">{pct}% occupied · {w.beds-w.occupied} free</p>
 <div className="mt-3 flex gap-2"><button className="btn-soft flex-1" onClick={()=>setWards(wards.map(x=>x.id===w.id?{...x,occupied:Math.min(x.beds,x.occupied+1)}:x))}>Admit +1</button>
 <button className="btn-soft flex-1" onClick={()=>setWards(wards.map(x=>x.id===w.id?{...x,occupied:Math.max(0,x.occupied-1)}:x))}>Discharge -1</button></div></div>})}</section>}
