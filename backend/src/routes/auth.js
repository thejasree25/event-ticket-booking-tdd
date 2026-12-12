import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { pool } from '../db.js';
import { AppError } from '../utils/errors.js';
const router=Router();
const registerSchema=z.object({name:z.string().trim().min(2).max(120),email:z.string().trim().email().max(190),password:z.string().min(8).max(100)});
const loginSchema=z.object({email:z.string().trim().email(),password:z.string().min(1)});
function tokenFor(user){return jwt.sign({id:user.id,email:user.email,role:user.role,name:user.name},process.env.JWT_SECRET||'dev-only-change-me',{expiresIn:process.env.JWT_EXPIRES_IN||'1d'});}
router.post('/register',async(req,res,next)=>{try{const input=registerSchema.parse(req.body);const email=input.email.toLowerCase();const [exists]=await pool.execute('SELECT id FROM users WHERE email=?',[email]);if(exists.length)throw new AppError(409,'An account with this email already exists');const hash=await bcrypt.hash(input.password,12);const [result]=await pool.execute('INSERT INTO users(name,email,password_hash) VALUES(?,?,?)',[input.name,email,hash]);const user={id:result.insertId,name:input.name,email,role:'customer'};res.status(201).json({message:'Account created',token:tokenFor(user),user});}catch(e){next(e);}});
router.post('/login',async(req,res,next)=>{try{const input=loginSchema.parse(req.body);const [rows]=await pool.execute('SELECT id,name,email,password_hash,role FROM users WHERE email=?',[input.email.toLowerCase()]);if(!rows.length||!(await bcrypt.compare(input.password,rows[0].password_hash)))throw new AppError(401,'Invalid email or password');const {password_hash,...user}=rows[0];res.json({message:'Login successful',token:tokenFor(user),user});}catch(e){next(e);}});
export default router;
