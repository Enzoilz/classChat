import {Request, Response} from 'express';
import { Server } from 'socket.io';
import messageModels from '../models/message.models';
import roomsModels from '../models/rooms.models';

class MessageController {
    //constructor(parameters) {
        
    //}

    getMessage = async (req: Request, res: Response) => {
        try {
            const { slug } = req.params;

            const room = await roomsModels.findOne({ slug });

            if (!room) {
                return res.status(404).json({
                    message: 'Salon introuvable'
                });
            };

            const messages = await messageModels.find({
                room: room._id
            });

            return res.status(200).json({
                messages
            });
            
        } catch (error) {
            res.status(500).json({
                message: 'server error'
            });
        };
    };

    createMessage = async (req: Request, res: Response) => {
        try {
            const { slug } = req.params;
            const { content, author} = req.body;

            if (
                typeof content !== 'string' ||
                typeof author !== 'string' ||
                !content.trim() ||
                !author.trim()
            ) {
                return res.status(400).json({
                    message: 'Donnée invalides'
                });
            }

            const room = await roomsModels.findOne({ slug });

            if (!room) {
                return res.status(404).json({
                    message: 'Impossible de récupéré le salon'
                });
            };

            const message = await messageModels.create({
                content: content.trim(),
                author: content.trim(),
                room: room._id
            });

            const io = req.app.get('io') as Server;

            io.to(slug).emit('new-message', message)

            return res.status(200).json({
                message: 'Message envoyé',
                data: message
            });
            
        } catch (error) {
            res.status(500).json({
                message: 'server error'
            });
        };
    };
};

export default new MessageController;