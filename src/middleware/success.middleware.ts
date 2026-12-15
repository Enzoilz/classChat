import { Response } from 'express';

const successResponse = (
    res: Response,
    message: string,
    data: any,
    status: number = 200
) => {
    return res.status(status).json({
        status,
        message,
        data
    });
};

export default successResponse;