import express, {Request, Response} from 'express';
import {register, login} from '../controller/auth.controller';
const router = express.Router();

router.get('/api/auth/register', register);
router.get('/api/auth/login', login);

export default router;