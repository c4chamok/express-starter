import express from "express";
import cors from "cors";
import helmet from "helmet";
import { globalErrorHandler } from "./common/middlewares";
import customMorgan from "./utils/customMorgan";
import { sendResponse } from "./utils/response";

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(customMorgan);


app.get("/", (req, res) => {
    sendResponse(res, {
        myNum: Math.random(),
    }, "Welcome to the API");
});

app.use(globalErrorHandler);

export default app;