import express, { type Express, type Request, type Response } from "express"
import serverConfig from "./config/server.config.ts"
import errorHandler from "./utils/errorHandler.ts"
import apiRouter from "./routes/index.ts"
import { connectDB } from "./db/index.ts"
import { StatusCodes } from "http-status-codes"
import ApiResponse from "./utils/apiResponse.ts"

const app: Express = express();

app.use(express.json());
app.use(express.urlencoded());
app.use(express.text());

app.get("/ping", (req: Request, res: Response) => {
    res.status(StatusCodes.OK).json(new ApiResponse(StatusCodes.OK, {}, "Server is alive."))
})

app.use("/api", apiRouter)

app.use(errorHandler)

app.listen(serverConfig.PORT, async () => {
    console.log(`Server is listening on port ${serverConfig.PORT} in ${serverConfig.NODE_ENV} mode.`)
    await connectDB()
})
