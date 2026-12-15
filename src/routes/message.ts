import express from 'express';
import MessageController from '../controller/message.controller';
const router = express.Router({ mergeParams: true });

router.get('/messages', MessageController.getMessage);
router.post('/messages', MessageController.createMessage)

export default router;