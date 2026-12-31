
import type {Patient,Doctor,Appointment,Ward,Bill,Medicine} from './types';
export const seedPatients:Patient[]=[
{id:'P-1001',name:'Fatima Noor',age:34,gender:'Female',phone:'923001234567',condition:'Diabetes review',doctor:'Dr. Ayesha Khan',status:'OPD',ward:'—'},
{id:'P-1002',name:'Ali Raza',age:52,gender:'Male',phone:'923111234567',condition:'Chest pain observation',doctor:'Dr. Omar Farooq',status:'Admitted',ward:'Cardiology Ward'},
{id:'P-1003',name:'Maryam Aslam',age:27,gender:'Female',phone:'923211234567',condition:'Normal delivery',doctor:'Dr. Sana Iqbal',status:'Admitted',ward:'Maternity Ward'},
{id:'P-1004',name:'Bilal Ahmed',age:19,gender:'Male',phone:'923331234567',condition:'Fracture follow-up',doctor:'Dr. Hassan Tariq',status:'OPD',ward:'—'}];
export const seedDoctors:Doctor[]=[
{id:'D1',name:'Dr. Ayesha Khan',specialty:'Internal Medicine',fee:2500,available:true,patients:18},
{id:'D2',name:'Dr. Omar Farooq',specialty:'Cardiology',fee:4000,available:true,patients:14},
{id:'D3',name:'Dr. Sana Iqbal',specialty:'Gynaecology',fee:3500,available:true,patients:16},
{id:'D4',name:'Dr. Hassan Tariq',specialty:'Orthopaedics',fee:3000,available:false,patients:9}];
export const seedAppointments:Appointment[]=[
{id:'A1',patient:'Fatima Noor',doctor:'Dr. Ayesha Khan',date:'2027-01-02',time:'10:00',type:'OPD Consultation',status:'Scheduled'},
{id:'A2',patient:'Bilal Ahmed',doctor:'Dr. Hassan Tariq',date:'2027-01-02',time:'11:30',type:'Follow-up',status:'Scheduled'},
{id:'A3',patient:'Ali Raza',doctor:'Dr. Omar Farooq',date:'2027-01-02',time:'12:00',type:'ECG Review',status:'Scheduled'}];
export const seedWards:Ward[]=[
{id:'W1',name:'Cardiology Ward',beds:20,occupied:14,type:'Monitored'},
{id:'W2',name:'Maternity Ward',beds:16,occupied:11,type:'Mother & Baby'},
{id:'W3',name:'General Ward',beds:40,occupied:27,type:'General'},
{id:'W4',name:'ICU',beds:10,occupied:7,type:'Critical Care'}];
export const seedBills:Bill[]=[
{id:'B-501',patient:'Ali Raza',items:'Room, ECG, medicines',amount:85000,paid:50000,status:'Partial'},
{id:'B-502',patient:'Maryam Aslam',items:'Delivery package',amount:120000,paid:120000,status:'Paid'},
{id:'B-503',patient:'Fatima Noor',items:'Consultation + labs',amount:6500,paid:0,status:'Pending'}];
export const seedMedicines:Medicine[]=[
{id:'M1',name:'Paracetamol 500mg',stock:420,price:120,expiry:'2027-08'},
{id:'M2',name:'Amoxicillin 250mg',stock:180,price:450,expiry:'2027-05'},
{id:'M3',name:'Insulin Glargine',stock:36,price:2800,expiry:'2027-03'},
{id:'M4',name:'ORS Sachets',stock:650,price:80,expiry:'2028-01'}];
