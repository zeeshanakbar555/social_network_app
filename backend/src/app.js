import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import userRouter from "./routes/user.route.js";
import followRouter from "./routes/follow.route.js"
import postRouter from "./routes/post.router.js"
import commentRouter from "./routes/comment.route.js"
import connectDB from "./db/connectDB.js";
dotenv.config();

const app = express();

//middlewares
// Enhanced CORS configuration
const allowedOrigins = (process.env.FRONTEND_URL || 'https://social-network-app-e9ek.vercel.app/')
    .split(',')
    .map((o) => o.trim().replace(/\/$/, ''))
    .filter(Boolean)
    .concat(['http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:5174', 'http://127.0.0.1:5174']);

app.use(cors({
    origin: (origin, cb) => {
        const isMyVercelApp = origin && /^https:\/\/social-network-app[a-z0-9-]*\.vercel\.app$/.test(origin);
        if (!origin || isMyVercelApp || allowedOrigins.includes(origin)) return cb(null, true);
        return cb(null, false);
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Cookie'],
    exposedHeaders: ['Set-Cookie'],
    optionsSuccessStatus: 204
}));

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(cookieParser());

// Make sure DB is connected before every request (serverless friendly)
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error("DB connection failed:", error.message);
        res.status(500).json({ message: "Database connection failed", success: false });
    }
});

app.get("/", (req, res) => res.json({ status: "OK", message: "Social media API is running" }));


// routing congigutration
app.use("/api/v1/user", userRouter);
app.use("/api/v1", followRouter);
app.use("/api/v1/post", postRouter);
app.use("/api/v1/comment", commentRouter);

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(err.status || 500).json({
        message: err.message || 'Internal server error',
        success: false,
        error: process.env.NODE_ENV === 'development' ? err : {}
    });
});

export default app;
