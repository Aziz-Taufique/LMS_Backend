import express from "express"
import router from "./user.route.ts";

const userRouter = express.Router();

userRouter.use("/", router);

export default userRouter;