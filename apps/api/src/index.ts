import express, { type Express } from "express";
import healthRouter from "#/routes/health.js";

const app: Express = express();

const PORT = process.env["PORT"] ?? 8000;

app.use("/health", healthRouter);

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
