export class AppError extends Error { constructor(status, message) { super(message); this.status = status; } }
export function notFound(_req,res){res.status(404).json({message:'Route not found'});}
export function errorHandler(err,_req,res,_next){ if(err?.name==='ZodError'){return res.status(400).json({message:err.issues?.map(i=>`${i.path.join('.')||'request'}: ${i.message}`).join('; ')||'Invalid request'});} console.error(err); const status=err.status||500; res.status(status).json({message:status===500?'Internal server error':err.message}); }
