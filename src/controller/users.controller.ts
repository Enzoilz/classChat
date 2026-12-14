import User from "../models/user.model";
import express, {Request, Response} from 'express';

const getAll = async (req:Request, res:Response) => {
    try {
        const users = await User.find();

        if (!users) {
            return console.error('users is not define');
        };

        res.json(users);
    } catch (error) {
        res.status(500).send(`Error : ${error}`);
    };
};

export default getAll;