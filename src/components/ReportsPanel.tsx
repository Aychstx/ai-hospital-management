
import {money} from '../lib/hospital';
export default function ReportsPanel({rows}:{rows:{label:string;value:number;display:string}[]}){
 const max=Math.max(...rows.map(r=>r.value),1);
 return <section className="card"><h2 className="text-xl font-black text-[#172333]">Hospital reports</h2><p className="mb-4 text-sm text-gray-500">Live operational summary generated from patients, wards, billing and pharmacy data. Revenue collected: {money(rows.find(r=>r.label==='Revenue collected')?.value||0)}.</p>
 <div className="space-y-3">{rows.map(r=><div key={r.label}><div className="flex justify-between text-sm"><span className="font-semibold">{r.label}</span><b>{r.display}</b></div>
 <div className="mt-1 h-3 overflow-hidden rounded-full bg-[#f8ede5]"><div className="h-full bg-[#172333]" style={{width:Math.max(3,r.value/max*100)+'%'}}/></div></div>)}</div>
 <button className="btn-primary mt-5" onClick={()=>window.print()}>Print report</button></section>}
