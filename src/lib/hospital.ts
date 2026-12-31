
export const money=(n:number)=>'PKR '+n.toLocaleString('en-PK');
export const wa=(phone:string,msg:string)=>`https://wa.me/${phone.replace(/\D/g,'')}?text=${encodeURIComponent(msg)}`;
export const occupancy=(occupied:number,beds:number)=>beds?Math.round(occupied/beds*100):0;
export const billStatus=(amount:number,paid:number)=>paid>=amount?'Paid':paid>0?'Partial':'Pending';
