
import type {Doctor} from '../lib/types';import {money} from '../lib/hospital';
export default function DoctorsPanel({doctors,setDoctors}:{doctors:Doctor[];setDoctors:(d:Doctor[])=>void}){
 return <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{doctors.map(d=><div key={d.id} className="card"><div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#e8cfc0] text-xl font-black text-[#172333]">{d.name.replace('Dr. ','')[0]}</div>
 <h3 className="mt-3 font-black text-[#172333]">{d.name}</h3><p className="text-sm text-gray-500">{d.specialty}</p><p className="mt-2 text-sm">Consultation <b>{money(d.fee)}</b></p><p className="text-sm">Patients today <b>{d.patients}</b></p>
 <button className={`mt-3 w-full rounded-xl px-3 py-2 text-sm font-bold ${d.available?'bg-green-100 text-green-800':'bg-red-100 text-red-700'}`} onClick={()=>setDoctors(doctors.map(x=>x.id===d.id?{...x,available:!x.available}:x))}>{d.available?'Available — tap to mark off duty':'Off duty — tap to mark available'}</button></div>)}</section>}
