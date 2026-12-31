
import {useState} from 'react';import type {Patient} from '../lib/types';import {wa} from '../lib/hospital';
export default function PatientsPanel({patients,setPatients,doctors}:{patients:Patient[];setPatients:(p:Patient[])=>void;doctors:string[]}){
 const [q,setQ]=useState('');const [form,setForm]=useState({name:'',age:'',phone:'',condition:'',doctor:doctors[0]||'',status:'OPD'});
 const list=patients.filter(p=>(p.name+p.condition+p.doctor).toLowerCase().includes(q.toLowerCase()));
 const add=()=>{if(!form.name||!form.phone)return;setPatients([{id:'P-'+(1000+patients.length+1),name:form.name,age:Number(form.age)||0,gender:'—',phone:form.phone,condition:form.condition||'General checkup',doctor:form.doctor,status:form.status as Patient['status'],ward:form.status==='Admitted'?'General Ward':'—'},...patients]);setForm({...form,name:'',age:'',phone:'',condition:''})};
 return <section className="grid gap-4 lg:grid-cols-[1fr_340px]"><div className="card"><div className="mb-3 flex flex-wrap gap-2"><h2 className="text-xl font-black text-[#172333]">Patients</h2><input className="input ml-auto max-w-xs" placeholder="Search patient, condition, doctor" value={q} onChange={e=>setQ(e.target.value)}/></div>
 <div className="space-y-2">{list.map(p=><div key={p.id} className="flex flex-wrap items-center gap-3 rounded-xl bg-[#f8ede5] p-3"><div className="grid h-10 w-10 place-items-center rounded-full bg-[#172333] font-bold text-white">{p.name[0]}</div><div className="min-w-44"><b>{p.name}</b><p className="text-xs text-gray-500">{p.id} · Age {p.age} · {p.condition}</p></div><span className="rounded-full bg-white px-2 py-1 text-xs font-bold">{p.status}</span><span className="text-sm">{p.doctor}</span><span className="text-sm text-gray-500">{p.ward}</span>
 <a className="btn-soft ml-auto" target="_blank" href={wa(p.phone,`Assalamualaikum ${p.name}, this is a reminder from the hospital regarding your ${p.condition}. Please contact us if you need help.`)}>WhatsApp</a>
 <button className="text-sm font-bold text-red-600" onClick={()=>setPatients(patients.filter(x=>x.id!==p.id))}>Delete</button></div>)}</div></div>
 <form className="card h-fit space-y-3" onSubmit={e=>{e.preventDefault();add()}}><h3 className="font-black text-[#172333]">Register patient</h3>
 <input className="input" placeholder="Patient name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
 <input className="input" placeholder="Age" type="number" value={form.age} onChange={e=>setForm({...form,age:e.target.value})}/>
 <input className="input" placeholder="WhatsApp e.g. 923001234567" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/>
 <input className="input" placeholder="Condition / reason" value={form.condition} onChange={e=>setForm({...form,condition:e.target.value})}/>
 <select className="input" value={form.doctor} onChange={e=>setForm({...form,doctor:e.target.value})}>{doctors.map(d=><option key={d}>{d}</option>)}</select>
 <select className="input" value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option>OPD</option><option>Admitted</option><option>Emergency</option><option>Discharged</option></select>
 <button className="btn-primary w-full">Add patient</button></form></section>}
