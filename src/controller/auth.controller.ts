import User from "../models/user.model";
import bcrypt from 'bcryptjs';
import { Request, Response } from "express";

const login = async (req:Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: 'Email ou Mot de passe incorrect'
            });
        };

        const passwordValid = await bcrypt.compare(password, user.password);

        if (!passwordValid) {
            return res.status(401).json({
                message: 'Email ou mot de passe incorrect'
            });
        };

        res.status(200).json({
            message: 'Message réussie.',
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
            }
        });
    } catch (error) {
        res.status(500).json({
            message: 'server error'
        });
    };
};