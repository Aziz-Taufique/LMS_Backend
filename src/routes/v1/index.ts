import express from "express"
import userRouter from "../userRoutes/index.ts";

const v1Router = express.Router();

v1Router.use("/user", userRouter);

export default v1Router;