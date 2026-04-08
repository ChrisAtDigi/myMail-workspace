import express from "express";
import cors from "cors";
import { env } from "./config/env";
import { authGuard } from "./middleware/auth.guard";
import { errorHandler } from "./middleware/error.handler";
import authRoutes from "./routes/auth.routes";
import mailRoutes from "./routes/mail.routes";
import labelRoutes from "./routes/label.routes";

const app = express();

app.use(cors({ origin: env.FRONTEND_URL }));
app.use(express.json());

// Health check — no auth required
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// Public auth routes
app.use("/api/auth", authRoutes);

// Protected routes
app.use("/api/mail", authGuard, mailRoutes);
app.use("/api/labels", authGuard, labelRoutes);

app.use(errorHandler);

app.listen(env.PORT, () => {
  console.log(`Server running on port ${env.PORT}`);
});

export default app;
