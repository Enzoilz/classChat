import { Request, Response } from "express";
import roomsModels from "../models/rooms.models";

class RoomController {
    //constructor() {
        
    //}

    getRoomsAll = async (req: Request, res: Response) => {
        try {
            const rooms = await roomsModels.find();

            if (rooms.length == 0) {
                return res.status(404).json({
                    message: "il n'y a pas de salon pour le moment"
                });
            };

            res.status(200).json(rooms);
        } catch (error) {
            res.status(500).json({
                message: 'Error server'
            });
        }
    };

    createRoom = async (req: Request, res: Response) => {
        try {
            const {name, description} = req.body;

            if (
                typeof name !== 'string' ||
                typeof description !== 'string'
            ) {
                return res.status(400).json({
                    message: "Le format n'est pas valide"
                });
            };

            const cleanName = name.trim();
            const cleanDesc = description.trim();

            if (cleanName == "" || cleanDesc == "") {
                return res.status(400).json({
                    message: "Le nom et le prenom sont requis pour l'inscription"
                });
            };

            const cleanSlug = cleanName.toLowerCase();

            const rooms = await roomsModels.findOne({ name: cleanName });

            if (rooms) {
                return res.status(409).json({
                    message: 'Le salon exist déjà'
                });
            };

            await roomsModels.create({ name: cleanName, description: cleanDesc, slug: cleanSlug });

            res.status(201).json({
                message: `Salon crée ${cleanName}`,
            });
        } catch (error) {
            res.status(500).json({
                message: 'Server Error'
            });
        };
    };
};

export default new RoomController();