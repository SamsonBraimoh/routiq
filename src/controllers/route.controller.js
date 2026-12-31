import { registerRoute, getAllRoutes, getRouteByID, getBusesByRoute, updateRoute, deleteRoute } from "../services/route.service.js";

export const createRoute = async (req, res) => {
    try{
         const routeData =  req.validatedRouteData;
         const newRoute = await registerRoute(routeData)

         return res.status(200).json({
            message: "Route created successfully",
            data: newRoute
         })
    }
    catch(error){
        console.log("Bus creation error:", error)
        return res.status(500).json({
            message: "Unable to create route"
        })
    }
}

export const getRoutes = async (req, res) => {
    try{

        const status = req.query.status || 'active';

        if (!['active', 'inactive', 'all'].includes(status)) {
            return res.status(400).json({
                message: 'Invalid route status'
            });
        }

        console.log('Requested status:', status);

        const routes = await getAllRoutes(status);

        res.status(200).json({
            message: 'Routes retrieved successfully',
            data: routes
        })
    }
    catch(error){
        console.error('Route retrieval error:', error);
        

        return res.status(500).json({
            message: 'Unable to retrieve routes'
        });
    }
}

export const getRoutesByID = async (req, res) => {
    try {
        const id = req.params.id
        const routeByID = await getRouteByID(id)

        if(!routeByID){
            return res.status(404).json({
                Message: "Bus not found"
            })
        }

        res.status(200).json({
            message: 'Route retrieved successfully',
            data: routeByID
        })
    } catch (error) {
        console.error('Route retrieval error:', error);

        return res.status(500).json({
            message: 'Unable to retrieve route'
        });
    }

}

export const retrieveBusesByRoute = async (req, res) => {
   try { const id = req.params.id;
    const busesByRoute = await getBusesByRoute(id)

    if(!busesByRoute){
        res.status(400).json({
            message: 'Route not found'
        })
    }

    res.status(200).json({
        message: "Buses retrieved successfully",
        data: {
            routeName: busesByRoute.route_name,
            buses: busesByRoute.buses
        }
    })

} catch(error){
    console.error('Buses retrieval error:', error);

        return res.status(500).json({
            message: 'Unable to retrieve buses'
        });
}
}


export const routeUpdate = async (req, res)=>{
    try {
        const id = req.params.id;
        const data = req.validatedRouteData;
        const routeUpdated = await updateRoute(id, data)

        return res.status(200).json({
            message: "Route updated successfully",
            data: routeUpdated
        })

    } catch (error) {
        console.error('Route deletion error:', error);
        if(error.code === 'P2025'){
            return res.status(400).json({
                Message: "Route not found"
            })
        }
        return res.status(500).json({
            message: 'Unable to update route'
        });
    }
}

export const routeDelete = async (req, res)=>{
    try {
        const id = req.params.id;
        const routeDeleted = await deleteRoute(id)

       return res.status(200).json({
            message: "Route deleted successfully",
            data: routeDeleted
        })
    } catch (error) 
    {
        if(error.code === 'P2025'){
             return res.status(400).json({
                Message: 'Route not found'
            })
        }
        
        if (error.message === 'cannot delete route with assigned buses') {
            return res.status(409).json({
                message: 'Cannot delete route while buses are assigned to it'
            });
        }
        
        // console.error('Route deletion error:', error);
        
        return res.status(500).json({
            message: 'Unable to delete route'
        })
    }
}