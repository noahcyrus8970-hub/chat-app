import express from "express";
import http from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";
import path from "path";
import authRoutes from "./auth.js";
import userRoutes from "./users.js";
import initSocket from "./socket.js";


dotenv.config();


const app = express();
const server = http.createServer(app);
const io = new Server(server);


app.use(express.json());
app.use(express.static("public"));


app.use("/api", authRoutes);
app.use("/api/admin", userRoutes);


initSocket(io);


server.listen(process.env.PORT, () => {
console.log("Servidor rodando");
});