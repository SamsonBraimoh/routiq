import express from 'express'
import { getBuses, getBusesById, createBus, deleteBusById, updateBusById  } from '../controllers/bus.controller.js'
import checkAdmin from '../middlewares/checkAdmin.js';
import { validatedBusData, validatedBusUpdateData } from '../middlewares/validateBusData.js';
import { validatedBusQuery } from '../middlewares/validateBusQuery.js';




const route = express.Router()

route.get('/', validatedBusQuery, getBuses);
route.get('/:id',  getBusesById)
route.post('/', checkAdmin, validatedBusData, createBus)
route.patch('/:id', checkAdmin, validatedBusUpdateData, updateBusById)
route.delete('/:id', checkAdmin, deleteBusById  )

export default route;