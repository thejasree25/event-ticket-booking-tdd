import { Router } from 'express';
import { pool } from '../db.js';
import { authenticate } from '../middleware/auth.js';
import { AppError } from '../utils/errors.js';
const router=Router();
router.use(authenticate);
router.get('/me',async(req,res,next)=>{try{const [rows]=await pool.execute(`SELECT b.id,b.event_id,b.tickets,b.unit_price,b.total_price,b.status,b.booked_at,b.cancelled_at,e.event_code,e.name AS event_name,e.venue,e.category,e.starts_at FROM bookings b JOIN events e ON e.id=b.event_id WHERE b.user_id=? ORDER BY b.booked_at DESC`,[req.user.id]);res.json(rows);}catch(e){next(e);}});
router.post('/:id/cancel',async(req,res,next)=>{const conn=await pool.getConnection();try{await conn.beginTransaction();const [rows]=await conn.execute('SELECT b.*,e.starts_at FROM bookings b JOIN events e ON e.id=b.event_id WHERE b.id=? FOR UPDATE',[req.params.id]);if(!rows.length)throw new AppError(404,'Booking not found');const b=rows[0];if(String(b.user_id)!==String(req.user.id))throw new AppError(403,'You can only cancel your own bookings');if(b.status==='cancelled')throw new AppError(409,'Booking has already been cancelled');if(new Date(b.starts_at)<=new Date())throw new AppError(400,'Bookings cannot be cancelled after the event starts');await conn.execute("UPDATE bookings SET status='cancelled',cancelled_at=NOW() WHERE id=?",[b.id]);await conn.execute('UPDATE events SET seats_available=seats_available+? WHERE id=?',[b.tickets,b.event_id]);await conn.commit();res.json({message:'Booking cancelled and tickets returned'});}catch(e){await conn.rollback();next(e);}finally{conn.release();}});
export default router;
