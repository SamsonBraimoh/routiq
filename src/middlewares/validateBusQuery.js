
import { busQuerySchema } from "../schemas/busQuery.schema.js";

// console.log('Query validation middleware executed');

export const validatedBusQuery = (req, res, next) =>{
    const result = busQuerySchema.safeParse(req.query)

    if(!result.success){
        return res.status(400).json({
            message: 'invalid query parameters',
            errors: result.error.issues
        })
    }
    req.validatedQuery = result.data;

    // console.log('Validated query:', req.validatedQuery);

    next()
}