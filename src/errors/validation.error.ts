import { StatusCodes } from "http-status-codes";
import BaseError from "./baseError.ts";

class RequiredError extends BaseError {
    constructor(message: string, methodName: string) {
        super(`${message}`, StatusCodes.BAD_REQUEST, `All fields are required in ${methodName} service.`);
    }
}

export default RequiredError;