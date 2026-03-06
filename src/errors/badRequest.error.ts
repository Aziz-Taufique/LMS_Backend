import { StatusCodes } from "http-status-codes";
import BaseError from "./baseError.ts";

export class BadRequest extends BaseError {
    constructor(description: string) {
        super("Bad request error", StatusCodes.BAD_REQUEST, `${description}`)
    }
}