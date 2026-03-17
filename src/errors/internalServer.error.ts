import { StatusCodes } from "http-status-codes";
import BaseError from "./baseError.ts";

class InterServerError extends BaseError {
    constructor(message: string) {
        super("Inter server error", StatusCodes.INTERNAL_SERVER_ERROR, `${message}`)
    }
}

export default InterServerError;