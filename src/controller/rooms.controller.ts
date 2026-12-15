import { NextFunction, Request, Response } from "express";
import createError from 'http-errors';
import roomsModels from "../models/rooms.models";
import successResponse from "../middleware/success.middleware";

class RoomController {
    //constructor() {
        
    //}

    getRoomsAll = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const rooms = await roomsModels.find();

            if (rooms.length == 0) {
                return next(createError(404, "il n'y a pas de salon pour le moment"));
            };

            return successResponse(res, 'OK', rooms, 200);
        } catch (error) {
            next(createError(500, 'Server Error'));
        };
    };

    createRoom = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const {name, description} = req.body;

            if (
                typeof name !== 'string' ||
                typeof description !== 'string'
            ) {
                return next(createError(400, "Le format n'est pas valide"))
            };

            const cleanName = name.trim();
            const cleanDesc = description.trim();

            if (cleanName == "" || cleanDesc == "") {
                return next(createError(400, "Le nom et le prenom sont requis pour la création du salon"));
            };

            const cleanSlug = cleanName.toLowerCase();

            const rooms = await roomsModels.findOne({ name: cleanName });

            if (rooms) {
                return next(createError(409, 'Le salon exist déjà'));
            };

            await roomsModels.create({ name: cleanName, description: cleanDesc, slug: cleanSlug });

            return successResponse(res, `Salon crée ${cleanName}`, rooms, 201);
        } catch (error) {
            next(createError(500, 'Server Error'));
        };
    };
};

export default new RoomController();