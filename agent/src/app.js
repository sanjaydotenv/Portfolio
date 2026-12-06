import express from "express";
import chat from "../src/chat/bot.js";
import cors from "cors";

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
app.use(express.json());
app.use(chat);

export default app;
