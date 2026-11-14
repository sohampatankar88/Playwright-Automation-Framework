
const winston = require('winston');
const path = require('path');

// Create logs folder path
const logDirectory = path.join(__dirname, '../logs');

const logger = winston.createLogger({

    // Minimum log level
    level: 'debug',

    // Log message format
    format: winston.format.combine(
        winston.format.timestamp({
            format: 'YYYY-MM-DD HH:mm:ss'
        }),
        winston.format.errors({ stack: true }),
        winston.format.printf(({ timestamp, level, message, stack }) => {
            return `${timestamp} [${level.toUpperCase()}]: ${stack || message}`;
        })
    ),

    // Where logs will be stored
    transports: [

        // Save all logs in application.log
        new winston.transports.File({
            filename: path.join(logDirectory, 'application.log')
        }),

        // Display logs in terminal
        new winston.transports.Console()
    ]

});

module.exports = { logger };
