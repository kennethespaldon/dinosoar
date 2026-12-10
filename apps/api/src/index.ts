import express, { type Express } from "express";

const app: Express = express();

const PORT = process.env["PORT"] ?? 8000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
