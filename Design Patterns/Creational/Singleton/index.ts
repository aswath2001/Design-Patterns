// Singleton Logger Class
// log method
// Can have multiple methods (database log, console log)


class Logger {
    private static instance: Logger;

    private constructor() { }

    public static getInstance(): Logger {
        if (!Logger.instance) {
            Logger.instance = new Logger();
        }
        return Logger.instance
    }

    public console(message: string) {
        const timestamp = new Date().toLocaleString();
        console.log(`${timestamp} [CONSOLE] : ${message}`);
    }

}


const logger1 = Logger.getInstance();
const logger2 = Logger.getInstance();
logger1.console("Hello World");
logger2.console("Hello World");

