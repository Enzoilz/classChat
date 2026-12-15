import {Request, Response} from 'express';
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

            const normalizeContent = content.trim().toLowerCase();
            const normalizeAuthor = author.trim().toLowerCase();

            const room = await roomsModels.findOne({ slug });

            if (!room) {
                return res.status(404).json({
                    message: 'Impossible de récupéré le salon'
                });
            };

            const messages = messageModels.create({
                content: normalizeContent,
                author: normalizeAuthor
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
};

export default new MessageController;