import BaseError from "./baseError.ts";
import { StatusCodes } from "http-status-codes";

class NotImplemented extends BaseError {
    constructor(methodeName: string) {
        super("Not implemented error", StatusCodes.NOT_IMPLEMENTED, `Methode ${methodeName} is not implemented yet`)
    }
}

export default NotImplemented;