class ApiResponse {
    statusCode: number;
    data: unknown;
    message: string;
    constructor(statusCode: number, data: unknown, message: string) {
        this.statusCode = statusCode;
        this.data = data;
        this.message = message;
    }
}

export default ApiResponse;