import jwt from 'jsonwebtoken';
import { AppError } from '../utils/errors.js';
export function authenticate(req,_res,next){
  const token=req.headers.authorization?.startsWith('Bearer ')?req.headers.authorization.slice(7):null;
  if(!token) return next(new AppError(401,'Authentication required'));
  try { req.user=jwt.verify(token,process.env.JWT_SECRET || 'dev-only-change-me'); next(); }
  catch { next(new AppError(401,'Invalid or expired token')); }
}
export function adminOnly(req,_res,next){ if(req.user?.role!=='admin') return next(new AppError(403,'Admin access required')); next(); }
