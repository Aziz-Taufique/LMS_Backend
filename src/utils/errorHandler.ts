import { StatusCodes } from "http-status-codes";
import BaseError from "../errors/baseError.ts";
import { type Request, type Response, type NextFunction } from "express"
import serverConfig from "../config/server.config.ts";

function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
    if (serverConfig.NODE_ENV === "development") {
        if (err instanceof BaseError) {
            res.status(err.statusCode).json({
                success: false,
                statusCode: err.statusCode,
                name: err.name,
                description: err.description,
                stack: err.stack
            })
        } else {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
                success: false,
                name: err.message,
            })
        }
    } else if (serverConfig.NODE_ENV === "production") {
        if (err instanceof BaseError && err.isOperational) {
            console.log("HOOD")
        } else {
            // error in middleware
            console.log("UNEXPECTED ERROR", err)
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
                status: "Fails",
                message: "Something wents wrong"
            })
        }
    }
}

export default errorHandler;