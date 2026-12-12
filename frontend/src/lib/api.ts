import axios from 'axios';
export const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'http://localhost:5000/api'});
api.interceptors.request.use(config=>{const token=localStorage.getItem('eventra_token');if(token)config.headers.Authorization=`Bearer ${token}`;return config;});
api.interceptors.response.use(r=>r,e=>Promise.reject(new Error(e.response?.data?.message||e.message||'Request failed')));
export type EventItem={id:number;event_code:string;name:string;description:string;venue:string;category:string;starts_at:string;ticket_price:number;seats_available:number;image_url?:string};
export type Booking={id:number;event_id:number;tickets:number;unit_price:number;total_price:number;status:'confirmed'|'cancelled';booked_at:string;event_code:string;event_name:string;venue:string;category:string;starts_at:string};
