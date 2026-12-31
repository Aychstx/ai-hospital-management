
import {useState} from 'react';
import Header from './components/Header';import StatsBar from './components/StatsBar';import PatientsPanel from './components/PatientsPanel';
import DoctorsPanel from './components/DoctorsPanel';import AppointmentsPanel from './components/AppointmentsPanel';import WardsPanel from './components/WardsPanel';
import BillingPanel from './components/BillingPanel';import PharmacyPanel from './components/PharmacyPanel';import ReportsPanel from './components/ReportsPanel';
import {useLocalStorage} from './hooks/useLocalStorage';
import {seedPatients,seedDoctors,seedAppointments,seedWards,seedBills,seedMedicines} from './lib/data';
import {money,occupancy} from './lib/hospital';
export default function App(){
 const [tab,setTab]=useState('Overview');
 const [patients,setPatients]=useLocalStorage('hospital-patients',seedPatients);
 const [doctors,setDoctors]=useLocalStorage('hospital-doctors',seedDoctors);
 const [appointments,setAppointments]=useLocalStorage('hospital-appointments',seedAppointments);
 const [wards,setWards]=useLocalStorage('hospital-wards',seedWards);
 const [bills,setBills]=useLocalStorage('hospital-bills',seedBills);
 const [medicines,setMedicines]=useLocalStorage('hospital-medicines',seedMedicines);
 const beds=wards.reduce((s,w)=>s+w.beds,0),occupied=wards.reduce((s,w)=>s+w.occupied,0);
 const revenue=bills.reduce((s,b)=>s+b.paid,0),outstanding=bills.reduce((s,b)=>s+(b.amount-b.paid),0);
 const stats=[{label:'Patients',value:String(patients.length),sub:patients.filter(p=>p.status==='Admitted').length+' admitted'},
 {label:'Doctors available',value:String(doctors.filter(d=>d.available).length),sub:'of '+doctors.length+' doctors'},
 {label:'Appointments',value:String(appointments.filter(a=>a.status==='Scheduled').length),sub:'scheduled'},
 {label:'Bed occupancy',value:occupancy(occupied,beds)+'%',sub:occupied+' of '+beds+' beds'},
 {label:'Revenue collected',value:money(revenue),sub:'from patient bills'},
 {label:'Outstanding',value:money(outstanding),sub:'balance due'}];
 const doctorNames=doctors.map(d=>d.name);
 return <div className="min-h-screen"><Header tab={tab} setTab={setTab}/>
 <main className="mx-auto max-w-7xl space-y-4 px-4 py-5">
 <section className="rounded-3xl bg-[#172333] p-6 text-white"><p className="text-sm font-bold uppercase tracking-widest text-[#e8cfc0]">Big flagship project · React · TypeScript · Vite · Tailwind</p>
 <h2 className="mt-1 text-3xl font-black">One system for the whole hospital.</h2>
 <p className="mt-2 max-w-3xl text-[#f8ede5]">Patients, doctors, appointments, wards and beds, billing, pharmacy and reports — connected in one clean dashboard for hospitals, clinics and medical centres. Sample data is clearly shown for demonstration; your data saves in this browser.</p></section>
 <StatsBar items={stats}/>
 {tab==='Overview'&&<section className="grid gap-4 lg:grid-cols-3">
   <div className="card"><h3 className="font-black text-[#172333]">Today at a glance</h3><ul className="mt-2 space-y-2 text-sm"><li>{appointments.filter(a=>a.status==='Scheduled').length} appointments scheduled</li><li>{patients.filter(p=>p.status==='Emergency').length} emergency patients</li><li>{medicines.filter(m=>m.stock<50).length} medicines low in stock</li><li>{money(outstanding)} outstanding from bills</li></ul></div>
   <div className="card lg:col-span-2"><h3 className="font-black text-[#172333]">Modules</h3><div className="mt-3 flex flex-wrap gap-2">{['Patients','Doctors','Appointments','Wards','Billing','Pharmacy','Reports'].map(t=><button key={t} className="btn-soft" onClick={()=>setTab(t)}>{t}</button>)}</div>
   <p className="mt-3 text-sm text-gray-500">Custom full-stack version can include role logins for admin, doctors, nurses, pharmacy and accounts, electronic medical records, lab reports, insurance, online payments, SMS/WhatsApp reminders and cloud database.</p></div></section>}
 {tab==='Patients'&&<PatientsPanel patients={patients} setPatients={setPatients} doctors={doctorNames}/>}
 {tab==='Doctors'&&<DoctorsPanel doctors={doctors} setDoctors={setDoctors}/>}
 {tab==='Appointments'&&<AppointmentsPanel items={appointments} setItems={setAppointments} doctors={doctorNames}/>}
 {tab==='Wards'&&<WardsPanel wards={wards} setWards={setWards}/>}
 {tab==='Billing'&&<BillingPanel bills={bills} setBills={setBills}/>}
 {tab==='Pharmacy'&&<PharmacyPanel items={medicines} setItems={setMedicines}/>}
 {tab==='Reports'&&<ReportsPanel rows={[{label:'Patients',value:patients.length,display:String(patients.length)},{label:'Occupied beds',value:occupied,display:occupied+' / '+beds},{label:'Appointments scheduled',value:appointments.filter(a=>a.status==='Scheduled').length,display:String(appointments.filter(a=>a.status==='Scheduled').length)},{label:'Revenue collected',value:revenue,display:money(revenue)},{label:'Outstanding balance',value:outstanding,display:money(outstanding)},{label:'Pharmacy stock units',value:medicines.reduce((s,m)=>s+m.stock,0),display:String(medicines.reduce((s,m)=>s+m.stock,0))}]}/>}
 <footer className="pb-4 text-center text-sm text-gray-500">AI Hospital Management System · Copyright © 2026 Ayesha Qaisar · All Rights Reserved · Custom full-stack hospital system: aychstx@gmail.com · https://ayeshaqaisar.aychstx.workers.dev</footer>
 </main></div>}
