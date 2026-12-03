import express from "express";
import applicationsRouter from "./routes/applications.routes.js";
import authRouter from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";

const app = express();

app.set("trust proxy", 1);

app.use(helmet());

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  }),
);

app.use(express.json());

app.use(cookieParser());

app.use("/api/applications", applicationsRouter);

app.use("/api/auth", authRouter);

app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "JobTrackly API is running" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`server listening to port ${PORT}..`);
});
