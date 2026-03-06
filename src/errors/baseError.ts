class BaseError extends Error {
    name: string;
    statusCode: number;
    description: string;
    details?: unknown;
    isOperational: boolean;
    constructor(name: string, statuCode: number, description: string, details?: unknown) {
        super(description);
        this.name = name;
        this.statusCode = statuCode;
        this.description = description;
        this.isOperational = true;
        Error.captureStackTrace(this, this.constructor)
    }
}

export default BaseError;