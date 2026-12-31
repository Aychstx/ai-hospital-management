
import {useState} from 'react';import type {Appointment} from '../lib/types';
export default function AppointmentsPanel({items,setItems,doctors}:{items:Appointment[];setItems:(a:Appointment[])=>void;doctors:string[]}){
 const [form,setForm]=useState({patient:'',doctor:doctors[0]||'',date:'2027-01-02',time:'10:00',type:'OPD Consultation'});const [msg,setMsg]=useState('');
 const add=()=>{if(!form.patient)return;if(items.some(a=>a.doctor===form.doctor&&a.date===form.date&&a.time===form.time&&a.status==='Scheduled')){setMsg('Double booking prevented: this doctor already has an appointment at that time.');return}setMsg('Appointment booked successfully.');setItems([{id:'A'+Date.now(),...form,status:'Scheduled'},...items]);setForm({...form,patient:''})};
 return <section className="grid gap-4 lg:grid-cols-[1fr_340px]"><div className="card"><h2 className="mb-3 text-xl font-black text-[#172333]">Appointments</h2><div className="space-y-2">{items.map(a=><div key={a.id} className="flex flex-wrap items-center gap-3 rounded-xl bg-[#f8ede5] p-3"><b>{a.time}</b><div><b>{a.patient}</b><p className="text-xs text-gray-500">{a.date} · {a.type} · {a.doctor}</p></div><span className="ml-auto rounded-full bg-white px-2 py-1 text-xs font-bold">{a.status}</span>
 {a.status==='Scheduled'&&<><button className="btn-soft" onClick={()=>setItems(items.map(x=>x.id===a.id?{...x,status:'Completed'}:x))}>Complete</button><button className="text-sm font-bold text-red-600" onClick={()=>setItems(items.map(x=>x.id===a.id?{...x,status:'Cancelled'}:x))}>Cancel</button></>}</div>)}</div></div>
 <form className="card h-fit space-y-3" onSubmit={e=>{e.preventDefault();add()}}><h3 className="font-black text-[#172333]">Book appointment</h3>
 <input className="input" placeholder="Patient name" value={form.patient} onChange={e=>setForm({...form,patient:e.target.value})}/>
 <select className="input" value={form.doctor} onChange={e=>setForm({...form,doctor:e.target.value})}>{doctors.map(d=><option key={d}>{d}</option>)}</select>
 <input className="input" type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/>
 <input className="input" type="time" value={form.time} onChange={e=>setForm({...form,time:e.target.value})}/>
 <select className="input" value={form.type} onChange={e=>setForm({...form,type:e.target.value})}><option>OPD Consultation</option><option>Follow-up</option><option>Lab Review</option><option>Procedure</option></select>
 <button className="btn-primary w-full">Book appointment</button>{msg&&<p className="rounded-xl bg-[#f8ede5] p-2 text-sm">{msg}</p>}</form></section>}
