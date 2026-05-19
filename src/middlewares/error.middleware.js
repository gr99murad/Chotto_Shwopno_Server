// src/middlewares/error.middleware.js
const errorHandler = (err, req, res, next) => {
    // Log the error internally
    console.error(`[${new Date().toISOString()}] ERROR: ${err.message}`);
    if (process.env.NODE_ENV === 'development') {
        console.error("Stack:", err.stack);
        if (err.sql) console.error("SQL Query:", err.sql);
        if (err.sqlMessage) console.error("SQL Message:", err.sqlMessage);
    }

    const statusCode = err.statusCode || 500;
    const message = err.message || 'An unexpected internal server error occurred.';

    // Specific error handling for common cases
    if (err.name === 'ValidationError' || (err.errors && Array.isArray(err.errors))) { // express-validator
        return res.status(400).json({
            success: false,
            message: 'Validation failed.',
            errors: err.errors || [{ msg: message }]
        });
    }

    if (err.code === 'ER_DUP_ENTRY') { // MySQL duplicate entry
        return res.status(409).json({
            success: false,
            message: 'Duplicate entry. A record with the provided unique information already exists.'
        });
    }

    if (err.name === 'MulterError') { // Multer file upload errors
        return res.status(400).json({
            success: false,
            message: `File upload error: ${err.message}. Field: ${err.field}`
        });
    }


    res.status(statusCode).json({
        success: false,
        message: message,
        // Optionally include stack trace in development for easier debugging
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    });
};

module.exports = errorHandler;