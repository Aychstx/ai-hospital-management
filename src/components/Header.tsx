
export default function Header({tab,setTab}:{tab:string;setTab:(t:string)=>void}){
 const tabs=['Overview','Patients','Doctors','Appointments','Wards','Billing','Pharmacy','Reports'];
 return <header className="sticky top-0 z-10 bg-[#172333] text-white shadow"><div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3">
 <div className="flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#e8cfc0] text-xl font-black text-[#172333]">+</div>
 <div><h1 className="font-black leading-tight">AI Hospital Management System</h1><p className="text-xs text-[#e8cfc0]">by Ayesha Qaisar · Professional Web Developer, Researcher and Mentor</p></div></div>
 <nav className="ml-auto flex flex-wrap gap-1">{tabs.map(t=><button key={t} onClick={()=>setTab(t)} className={`rounded-full px-3 py-1.5 text-sm font-semibold ${tab===t?'bg-[#e8cfc0] text-[#172333]':'hover:bg-white/10'}`}>{t}</button>)}</nav>
 </div></header>}
