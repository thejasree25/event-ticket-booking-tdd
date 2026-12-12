import dotenv from 'dotenv';dotenv.config();import {app} from './app.js';import {initDatabase} from './db.js';
const port=Number(process.env.PORT||5000);initDatabase().then(()=>app.listen(port,()=>console.log(`API listening at http://localhost:${port}`))).catch(err=>{console.error('Database initialization failed:',err.message);process.exit(1);});
