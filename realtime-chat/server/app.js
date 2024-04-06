import  http  from "http";
import express from "express";
import { Server } from "socket.io";
import path from "path";
import * as socketHandlers from "./socketHandlers.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.urlencoded({extended: true}));
app.use(express.static("public"));
app.use(express.json());

let server = http.createServer(app);

//const server = createServer(app);
const io = new Server(server , {});

const port = process.env.PORT || 5000;

process.env.TZ = "America/New_York";

io.on("connection", (socket) => {
    socket.on("join", (clientData) => {
        socketHandlers.handleJoin(socket, clientData);
        socketHandlers.handleGetRoomsAndUsers(io);
    });

    socket.on("disconnect", () => {
        socketHandlers.handleDisconnect(socket);
        socketHandlers.handleGetRoomsAndUsers(io);
    });

    socket.on("typing", (clientData) => {
        socketHandlers.handleTyping(socket, clientData);
    });

    socket.on("message", (clientData) => {
        socketHandlers.handleAddedMessage(io, clientData);
    });

    socket.on("tabopened", (clientData) => {
        socketHandlers.handleSomeoneOpenedTab(socket, clientData);
    });
});

//app.enable("trust proxy");

app.use((req, res, next) => {
    req.secure
        ? next()
        : res.redirect("https://" + req.headers.host + req.url);
});



app.get("/*", (request, response) => {
    response.sendFile(path.join(__dirname, "public/index.html"));
});

app.use((req, res, next) => {
    const error = new Error("No such route found");
    error.status = 404;
    next(error);
});

app.use((error, req, res, next) => {
    res.status(error.status || 500).send({
        error: {
            status: error.status || 500,
            message: error.message || "Internal Server Error",
        },
    });
});

server.listen(port, () => console.log(`starting on port ${port}`));
