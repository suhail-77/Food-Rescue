import express from "express";
import cors from "cors";
import helmet from "helmet";
import path from "node:path";
import { fileURLToPath } from "node:url";
import errorHandler from "./middleware/errorHandler.js";
import donationRouter from "./route/donationRouter.js";
import userRouter from "./route/userRouter.js";
import taskRouter from "./route/taskRouter.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(cors({ origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5000"] }));
app.use(express.json());
app.use(helmet({ contentSecurityPolicy: false }));

app.use("/api/donations", donationRouter);
app.use("/api/users", userRouter);
app.use("/api/tasks", taskRouter);

const distPath = path.join(__dirname, "../frontend/dist");
app.use(express.static(distPath));
app.get("/{*splat}", (req, res, next) => {
  if (req.path.startsWith("/api")) return next();
  res.sendFile(path.join(distPath, "index.html"));
});

app.use(errorHandler);

export default app;
