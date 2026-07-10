import express from "express";
import cors from "cors";
import tickRoutes from "./api/routes/tickRoutes";
import healthRoutes from "./api/routes/healthRoutes";
import metadataRoutes from "./api/routes/metadataRoutes";
import contextRoutes from "./api/routes/contextRoutes";
import replyRoutes from "./api/routes/replyRoutes";
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/v1", replyRoutes);
app.use("/v1", tickRoutes);
app.use("/v1", healthRoutes);
app.use("/v1", metadataRoutes);
app.use("/v1", contextRoutes);

// Home Route
app.get("/", (req, res) => {
    res.status(200).json({
        project: "Merchant Intelligence Engine",
        version: "1.0.0",
        status: "Running 🚀"
    });
});

export default app;