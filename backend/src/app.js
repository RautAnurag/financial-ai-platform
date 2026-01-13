import express from 'express';
import cors from 'cors';
import cookieParser from "cookie-parser";


/* Routes */
import authRoutes from './routes/auth.routes.js';
import researchSessionRoutes from './routes/researchSession.routes.js';
import extractRoutes from './routes/extract.routes.js';



const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));


/* Using Routes */
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/sessions', researchSessionRoutes)
app.use('/api/v1/sessions', extractRoutes)



export default app;