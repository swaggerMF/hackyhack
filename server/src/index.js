// src/index.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose"
import itemsRouter from "./routes/items.js"
import authRouter from "./routes/auth.js"
import {auth} from "./utils/auth.js"
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/items", itemsRouter);
app.use("/api/auth", authRouter);
app.use("/api/items", auth, itemsRouter); // protejează CRUD-ul

app.get("/api/health", (_req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log("API on", PORT));

const start = async () => {
  await mongoose.connect(process.env.MONGO_URI); // pune în .env
  app.listen(process.env.PORT || 4000, () => console.log("API ready"));
};

start();
