import { Request, Response, NextFunction } from 'express';

const errorMiddleware = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const status = err.status || 500;

    return res.status(status).json({
        status,
        message: err.message || 'Internal Server Error'
    });
};

export default errorMiddleware;