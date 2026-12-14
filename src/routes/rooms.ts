import express from 'express';
import RoomController from '../controller/rooms.controller';
const router = express.Router();

router.get('/', RoomController.getRoomsAll);
router.post('/create', RoomController.createRoom);

export default router;