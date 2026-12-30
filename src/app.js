import express from 'express'
import BusRoutes from './routes/buses.routes.js';
import Routes from './routes/routes.routes.js';


const app = express();
app.use(express.json());

app.use('/api/v1/buses', BusRoutes )
app.use('/api/v1/routes', Routes)


export default app;