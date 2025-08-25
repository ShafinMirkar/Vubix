class APiError extends Error {
    constructor(statusCode,message="Something went wrong",errors=[],stack=""){
        super(message)
        this.statusCode = statusCode
        this.message = message
        this.data = null
        this.success = false
        this.errors = errors
        if(stack){
            this.stack = stack;
        }else{
            Error.captureStackTrace(this, this.constructor)
            // The Error.captureStackTrace() method is a V8-specific (Node.js/Chrome) API used to customize and control stack traces for error objects.
            // Error.captureStackTrace(targetObject[, constructorOpt])
            // targetObject (required): The object where the stack property will be created. Usually, this is "this" inside a custom error class.
            // constructorOpt (optional): A function to exclude from the generated stack trace (and all frames above it). This helps clean up the trace by omitting boilerplate error constructors.
        }
    }
}
export {APiError}