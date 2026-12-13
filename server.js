import express from "express";
import cors from "cors";
import routes from "./routes/routes.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

//preview price
app.use("/booking", routes);

const runningPort = process.env.PORT;

app.listen(runningPort, () => {
    console.log("Server started on port", runningPort);
});
