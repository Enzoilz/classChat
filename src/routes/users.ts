import express, {Request, Response, NextFunction} from 'express';
const router = express.Router();

import usersControllers from '../controller/users.controller.js';

/* GET users listing. */
router.get('/', function(req: Request, res: Response) {
  res.send('respond with a resource');
});

router.post('/register', )

export default router;
