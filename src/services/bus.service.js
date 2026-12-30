import { number } from "zod";
import prisma from "../config/prisma.js"
import { error } from "node:console";

export const registerBus = async (busData) => {
    const route = await prisma.routes.findFirst({
        where: {
            route_name: busData.route
        }
    });
    if(!route){
        throw new Error('Route not found');
    }

    const busRegister = await prisma.buses.create({
        data: {
            plate_number: busData.plateNumber,
            capacity: busData.capacity,
            status: busData.status,
            route_id: route.route_id
        }
    })
    return busRegister
}

export const getAllBuses = async (filters, sortBy, order, skip, limit) => {
    const buses = await prisma.buses.findMany({
        where: filters,
        orderBy: {
            [sortBy]: order
        },
        skip,
        take: limit
    });
    return buses; 
}

export const getBusById = async (id) => {
    const busId = await prisma.buses.findUnique({
        where: {
            bus_id: Number(id),
        },
    });
    return busId
}

export const updateBus = async (id, data)=>{
        const updatedBus = await prisma.buses.update({
            where: {
                bus_id: Number(id)
            },
            data
        })
        // console.log('Prisma result:', updatedBus);
    return updatedBus    
}   

export const deleteBus = async (id) => {
    const deletedBus = await prisma.buses.delete({
        where: {
            bus_id: Number(id)
        }
    })
    // console.log('Service ID:', id);
    return deletedBus;
}