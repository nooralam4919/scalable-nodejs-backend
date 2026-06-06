class ApiResponse {
    constructor(statusCode, success, message = "success", data = null) {
        this.statusCode = statusCode;
        this.success = statusCode < 400; // status code less than 400 is considered success
        this.message = message;
        this.data = data;
    }

}

export default ApiResponse