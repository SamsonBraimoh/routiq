import { error } from "node:console"
import prisma from "../config/prisma.js"

export const registerRoute = async (routeData) => {
    const routeRegister = await prisma.routes.create({
       data: {
        route_name: routeData.routeName,
        origin: routeData.origin,
        destination: routeData.destination
       }
    })

    return routeRegister
}

export const getAllRoutes = async ( status = 'active') => {
    const routes = await prisma.routes.findMany({
        where: status === 'all' ? {} : { status }
    })
    
    return routes
}

export const getRouteByID = async (id) => {
    const routesByID = await prisma.routes.findUnique({
        where: {
          route_id: Number(id)   
        } 
    })
    return routesByID
}

export const getBusesByRoute = async (id) => {
    const busesByroute = await prisma.routes.findUnique({
        where: {
            route_id: Number(id)
        },
        include: {
            buses: true
        }
    })
    return busesByroute
}

export const updateRoute = async (id, data) => {
    const updatedRoute = await prisma.routes.update({
        where: {
            route_id: Number(id)
        }, 
        data: {
            route_name: data.routeName,
            origin: data.origin,
            destination: data.destination,
            status: data.status
        }
    })
    return updatedRoute
}

export const deleteRoute = async (id) => {
    const route = await prisma.routes.findUnique({
        where: {
            route_id: Number(id)
        }, 
        include: {
            buses: true
        }
    });
    if(!route){
        throw new Error("route not found");
    }
    if(route.buses.length > 0){
        throw new Error("cannot delete route with assigned buses")
    }

    const deletedRoute = await prisma.routes.delete({
        where: {
            route_id: Number(id)
        }
    })

    return deletedRoute;
}