import express from 'express';
import noteRoutes from './routes/noteRoutes';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

app.use(express.json()); // Built-in middleware for parsing JSON

// Routes
app.use('/notes', noteRoutes);

// Global Error Handler
app.use(errorHandler);

export default app;