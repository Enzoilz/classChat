import {Request, Response, NextFunction} from 'express';
import { Server } from 'socket.io';
import messageModels from '../models/message.models';
import roomsModels from '../models/rooms.models';
import createError from 'http-errors';
import successResponse from '../middleware/success.middleware';

class MessageController {
    //constructor(parameters) {
        
    //}

    getMessage = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { slug } = req.params;

            const room = await roomsModels.findOne({ slug });

            if (!room) {
                return next(createError(404, 'Salon introuvable'));
            };

            const messages = await messageModels.find({
                room: room._id
            });

            return successResponse(res, "OK", messages, 200); 
        } catch (error) {
            return next(createError(500, 'Server Error'));
        };
    };

    createMessage = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { slug } = req.params;
            const { content, author} = req.body;

            if (
                typeof content !== 'string' ||
                typeof author !== 'string' ||
                !content.trim() ||
                !author.trim()
            ) {
                return next(createError(400, 'Donnée invalides'));
            }

            const room = await roomsModels.findOne({ slug });

            if (!room) {
                return next(createError(404, 'Impossible de récupéré le salon'));
            };

            const message = await messageModels.create({
                content: content.trim(),
                author: content.trim(),
                room: room._id
            });

            const io = req.app.get('io') as Server;

            io.to(slug).emit('new-message', message)

            return successResponse(res, "Message envoyé", message, 200);
        } catch (error) {
            next(createError(500, 'Server Error'));
        };
    };
};

export default new MessageController;