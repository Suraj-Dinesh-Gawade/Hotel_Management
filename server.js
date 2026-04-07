import express from "express";
import routes from "./routes/routes.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json());

//preview price
app.use("/booking", routes);

app.listen(process.env.PORT, () => {
    console.log("Server started");
});
