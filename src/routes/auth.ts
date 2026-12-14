import express from 'express';
import {register, login} from '../controller/auth.controller';
const router = express.Router();

router.get('/register', register);
router.get('/login', login);

export default router;