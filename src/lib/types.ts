
export type Patient={id:string;name:string;age:number;gender:string;phone:string;condition:string;doctor:string;status:'OPD'|'Admitted'|'Discharged'|'Emergency';ward:string}
export type Doctor={id:string;name:string;specialty:string;fee:number;available:boolean;patients:number}
export type Appointment={id:string;patient:string;doctor:string;date:string;time:string;type:string;status:'Scheduled'|'Completed'|'Cancelled'}
export type Ward={id:string;name:string;beds:number;occupied:number;type:string}
export type Bill={id:string;patient:string;items:string;amount:number;paid:number;status:'Paid'|'Partial'|'Pending'}
export type Medicine={id:string;name:string;stock:number;price:number;expiry:string}
