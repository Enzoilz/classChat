import express from 'express';
import MessageController from '../controller/message.controller';
const router = express.Router();

router.get('/message', MessageController.getMessage);
router.post('/message', MessageController.createMessage)

export default router;