import express, { Application, Request, Response } from "express";
// import userRoutes from './routes/';
import carRoutes from './routes/cars';
// import { env } from "./config/env";
// import { connectDB } from "./config/database";
import { authenticateKey } from './middleware/auth.middleware';
import { myLogger } from './middleware/logger.middleware';
import { swaggerSpec } from "./config/swagger";
import swaggerUi from 'swagger-ui-express';
import { errorHandler } from "./middleware/errorHandler.middleware";
import cors from 'cors';
import authRoutes from './routes/auth';


// const PORT = env.port

const app: Application = express();
app.use(myLogger);
app.use(cors({
    origin: 'http://localhost:4200',
    credentials: true
}))

app.use(cookieParser());



// const startServer = async () => {
//   await connectDB();

//   app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
//   });

// }
// startServer();
app.use(express.json());
app.use('/cars', authenticateKey, carRoutes);
app.use('/api/v1/cars', authenticateKey, carRoutes);
app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

app.use('/api/v1/auth', authRoutes);
// ... the rest of app.ts




app.get("/ping", async (_req: Request, res: Response) => {
    res.json({
        message: "borya dai deneg"
    });
});

app.get('/bananas', async (_req: Request, res: Response) => {
    res.json({
        message: "this is bananas",
    });
});

app.get('/Borya', myLogger, async (_req: Request, res: Response) => {
    res.json({
        message: "Dai deneg bazhezhda",
    });
});

app.get("/pong", (_req: Request, _res: Response) => {
    console.log("Received request to /pong");
    throw new Error("Simulated error in /pong route");
});

app.get("/pung", async (_req: Request, _res: Response) => {
    console.log("Received request to /pung");
    throw new Error("Simulated error in /pung route");
});

app.get("/cars", async (_req: Request, res: Response) => {
    res.json({
        message: "this is cars",
    });
});




app.use(errorHandler);



export { app };

function cookieParser(): any {
    throw new Error("Function not implemented.");
}

