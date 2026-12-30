
import { routeRegistrationSchema, routeUpdateSchema } from "../schemas/routes.schema.js";

export const validatedRouteData = (req, res, next) => {
    const result = routeRegistrationSchema.safeParse(req.body)
    if(!result){
        res.status(400).json({
            message: "invalid route request",
            error: result.error.issues
        })
    }
    req.validatedRouteData = result.data

    next();
}

export const validateRouteUpdateData = (req, res, next) => {
        const result = routeUpdateSchema.safeParse(req.body)
        if(!result.success){
            res.status(400).json({
                message: 'Invalid route data',
                error: result.error.issues
            })
        }
            req.validatedRouteData = result.data
            
            console.log('validated', result.data)

            next();
}