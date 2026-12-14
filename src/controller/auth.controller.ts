import { Request, Response } from "express";
import User from "../models/user.model";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import type { StringValue } from 'ms';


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

        const JWTSECRET = process.env.JWT_SECRET;
        const JWTEXPIRE = process.env.JWT_EXPIRE_IN as StringValue;

        if (!JWTSECRET || !JWTEXPIRE) {
            throw new Error('JWT SECRET is not define');
        };

        const token = jwt.sign({
            id: user._id
        },
            JWTSECRET,
            {
                expiresIn: JWTEXPIRE
            }
        );

        res.status(200).json({
            message: 'Connexion réussie.',
            token: token,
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

const register = async (req: Request, res: Response) => {
    try {
        const { firstName, lastName, email, password } = req.body;

        if (
            typeof firstName !== 'string' || 
            typeof lastName !== 'string' || 
            typeof email !== 'string' || 
            typeof password !== 'string'
        ) {
            return res.status(400).json({
                message: "Le format n'est pas valide"
            });
        };

        const normalizeFirstName = firstName.trim();
        const normalizeLastName = lastName.trim();

        if (normalizeFirstName == "" || normalizeLastName.trim() == "") {
            return res.status(400).json({
                message: "Le nom et le prenom sont requis pour l'inscription"
            });
        };

        const normalizeEmail = email.trim().toLowerCase();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(normalizeEmail)) {
            return res.status(400).json({
                message: 'Email invalide'
            });
        };

        if (password.length < 8) {
            return res.status(400).json({
                message: 'Le mot de passe doit contenir au moins 8 cataractère'
            });
        };

        const user = await User.findOne({ email: normalizeEmail });

        if (user) {
            return res.status(409).json({
                message: 'cette email possède déjà un compte'
            });
        };

        const hashedPassword = await bcrypt.hash(password, 12);

        await User.create({ firstName: normalizeFirstName, lastName: normalizeLastName, email: normalizeEmail, password: hashedPassword });
    
        res.status(201).json({
            message: 'Utilisatieur crée'
        });
    } catch (error) {
        res.status(500).json({
            message: 'Server Error'
        });
    };
};

export {login, register};