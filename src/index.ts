import express, { json } from "express";
import path from "path";
import * as config from "./configs"
import { corsHandler } from "./helpers";
import { mainRouter } from "./modules"

const server = express();
server.use(json());
server.use(corsHandler)

server.use("/api",mainRouter)
server.use("/img" ,express.static('public'))

server.listen( process.env.PORT, ()=> {
    config;
    console.log("server started on port "+ process.env.PORT)
});