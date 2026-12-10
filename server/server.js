import app from "./app.js";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import {GraceFullShutDown} from "./utility/shutdown.js"

dotenv.config({ quiet: true });

const PORT = process.env.PORT || 5000;

connectDB();

const server = app;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}!`);
});


process.on("SIGINT",GraceFullShutDown(server));
process.on("SIGTERM",GraceFullShutDown(server));