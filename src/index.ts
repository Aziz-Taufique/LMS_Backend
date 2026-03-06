import express, { type Express, type NextFunction, type Request, type Response } from "express"
import serverConfig from "./config/server.config.ts"
import errorHandler from "./utils/errorHandler.ts"
import apiRouter from "./routes/index.ts"
import { connectDB } from "./db/index.ts"

const app: Express = express()

app.use(express.json())

app.use("/api", apiRouter)

app.use(errorHandler)

app.listen(serverConfig.PORT, async () => {
    console.log(`Server is listening on port ${serverConfig.PORT} in ${serverConfig.NODE_ENV} mode.`)
    await connectDB()
})
