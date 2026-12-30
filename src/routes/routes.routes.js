import express from 'express'
import { createRoute, getRoutes, getRoutesByID, retrieveBusesByRoute, routeUpdate, routeDelete } from '../controllers/route.controller.js';
import checkAdmin from '../middlewares/checkAdmin.js';
import { validatedRouteData, validateRouteUpdateData } from '../middlewares/validateRouteData.js';


const Routes = express.Router()

Routes.post('/', checkAdmin, validatedRouteData, createRoute )
Routes.get('/', getRoutes)
Routes.get('/:id', getRoutesByID)
Routes.get('/:id/buses', retrieveBusesByRoute)
Routes.patch('/:id', checkAdmin, validateRouteUpdateData,  routeUpdate)
Routes.delete('/:id', checkAdmin, routeDelete)

export default Routes;