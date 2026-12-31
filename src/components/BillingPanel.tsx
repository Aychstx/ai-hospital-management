
import {useState} from 'react';import type {Bill} from '../lib/types';import {money,billStatus} from '../lib/hospital';
export default function BillingPanel({bills,setBills}:{bills:Bill[];setBills:(b:Bill[])=>void}){
 const [form,setForm]=useState({patient:'',items:'',amount:''});
 const add=()=>{if(!form.patient||!form.amount)return;setBills([{id:'B-'+(500+bills.length+1),patient:form.patient,items:form.items||'Hospital services',amount:Number(form.amount),paid:0,status:'Pending'},...bills]);setForm({patient:'',items:'',amount:''})};
 return <section className="grid gap-4 lg:grid-cols-[1fr_340px]"><div className="card"><h2 className="mb-3 text-xl font-black text-[#172333]">Patient billing</h2><div className="space-y-2">{bills.map(b=><div key={b.id} className="flex flex-wrap items-center gap-3 rounded-xl bg-[#f8ede5] p-3"><div className="min-w-44"><b>{b.patient}</b><p className="text-xs text-gray-500">{b.id} · {b.items}</p></div>
 <span>Total <b>{money(b.amount)}</b></span><span>Paid <b>{money(b.paid)}</b></span><span>Balance <b>{money(b.amount-b.paid)}</b></span><span className="rounded-full bg-white px-2 py-1 text-xs font-bold">{b.status}</span>
 {b.paid<b.amount&&<button className="btn-soft ml-auto" onClick={()=>setBills(bills.map(x=>x.id===b.id?{...x,paid:x.amount,status:billStatus(x.amount,x.amount) as Bill['status']}:x))}>Mark paid</button>}
 <button className="btn-soft" onClick={()=>window.print()}>Print</button></div>)}</div></div>
 <form className="card h-fit space-y-3" onSubmit={e=>{e.preventDefault();add()}}><h3 className="font-black text-[#172333]">Create bill</h3>
 <input className="input" placeholder="Patient name" value={form.patient} onChange={e=>setForm({...form,patient:e.target.value})}/>
 <input className="input" placeholder="Items e.g. Room, labs, medicines" value={form.items} onChange={e=>setForm({...form,items:e.target.value})}/>
 <input className="input" placeholder="Amount PKR" type="number" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})}/>
 <button className="btn-primary w-full">Create bill</button></form></section>}
