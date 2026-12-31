import { registerBus, getAllBuses, getBusById, updateBus, deleteBus } from "../services/bus.service.js"
import prisma from "../config/prisma.js";

export const getBuses = async (req, res) => {
    const { status, capacity, route_id, sortBy, order, page, limit } = req.validatedQuery;
    
    const filters = {
        status,
        capacity,
        route_id
    }
    
    const sortingField = sortBy || 'bus_id';
    const sortingOrder = order || 'asc';

    const skip = (page -1) * limit

    const buses = await getAllBuses(filters, sortingField, sortingOrder, skip, limit);
        const totalBuses = await prisma.buses.count({
            where: filters
        })    

        const totalPages = Math.ceil(totalBuses / limit)
    res.json(
        {
            "message": "Welcome to Routiq buses API",
            pagination: {
                page,
                limit,
                totalBuses,
                totalPages
            },
            "buses": buses
        }   
    )
}

export const getBusesById = async (req, res) => {
    const busID = await getBusById(req.params.id)

    if(!busID){
        return res.status(404).json({
            Message: "Bus not found"
        })
    }

    res.json(
        {
            "message": "Bus details retrieved",
            "busId": busID
        }
    )
}

export const createBus = async (req, res) => {
    try {
    const busData = req.body


    const newBus = await registerBus(busData)

    return res.status(201).json(
        {
            "message": "Bus registered successfully",
            "data": newBus
        }
    )}
    catch(error) {

        if (error.message === 'Route not found') {
            return res.status(404).json({
                message: 'Route not found'
            });
        }
    
        if (error.message === 'Cannot assign bus to an inactive route') {
            return res.status(409).json({
                message: 'Cannot register bus under an inactive route'
            });
        }

        console.error('Bus registration error:', error);
        res.status(500).json(
            {
                "message": "Unable to register Bus"
            }
        )
    }
  
}    

export const updateBusById = async (req, res) => {
    try {
        const id = req.params.id;
        const data = req.validatedBusData;

        const updatedBus = await updateBus(id, data);
        
        // console.log('Controller:', req.validatedBusData);

        return res.status(200).json({
            message: 'Bus updated successfullyyyyy',
            data: updatedBus,
        })
    } catch(error){

        if (error.message === 'Route not found') {
            return res.status(404).json({
                message: 'Route not found'
            });
        }
        
        if (error.message === 'Cannot assign bus to an inactive route') {
            return res.status(409).json({
                message: 'Cannot reassign bus to an inactive route'
            });
        }

        if(error.code === 'P2025'){
            return res.status(404).json({
                message: 'Bus not found'
            })
        }
        console.error('Bus Updat error:', error);
        return res.status(500).json({
            message: 'Unable to update bus'
        });
    }
}

export const deleteBusById = async (req, res) => {
    try{
        const id = req.params.id;
        const deletedBus = await deleteBus(id);
        // console.log('Controller ID:', req.params.id);
        
        return res.status(200).json({
            message: 'Bus deleted successfully',
            data: deletedBus
        });

    } catch(error) {
        if(error.code === 'P2025'){
            return res.status(404).json({
                message: 'Bus not found'
            })
        }
        return res.status(500).json({
            message: 'Unable to delete bus'
        })
    }
}