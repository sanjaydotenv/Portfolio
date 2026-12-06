import express from "express";
import chat from "../src/chat/bot.js";

const app = express();
app.use(express.json());
app.use(chat);

export default app;
