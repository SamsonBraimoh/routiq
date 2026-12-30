import busRegistrationSchema from "../schemas/bus.schema.js";
import { updateSchema } from "../schemas/bus.schema.js";

export const validatedBusData = (req, res, next) => {
  const result = busRegistrationSchema.safeParse(req.body)
  
  if (!result.success){
    const fieldErrors = {}

        for(const issue of result.error.issues){

        const path = issue.path.join(".");

        if(fieldErrors[path]){
          fieldErrors[path].push(issue.message);
        }
        else{
             fieldErrors[path] = [issue.message]
        }
        
    }
    
    return res.status(400).json({
       "message": fieldErrors
     })
  } 

  next();
  
}


export const validatedBusUpdateData = (req, res, next)=>{
      const result = updateSchema.safeParse(req.body)
      if(!result.success){
        return res.status(400).json({
          message: 'invalid bus update data',
          errors: result.error.issues
        })
      }
      req.validatedBusData = result.data
      
      console.log('Validated:', result.data);

      next()
}