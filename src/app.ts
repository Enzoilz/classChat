import 'dotenv/config';
import connectDB from './config/db';
import createError from 'http-errors';
import express, {NextFunction, Request, Response} from 'express';
import path from 'path';
import cookieParser from 'cookie-parser';
import logger from 'morgan';
import { Server } from 'socket.io';
import { createServer } from 'http';

import indexRouter from './routes/index';
import roomsRouter from './routes/rooms';
import messageRouter from './routes/message';
import roomsModels from './models/rooms.models';
import errorMiddleware from './middleware/error.middleware';

const app = express();
const port = 3000;
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*'
  }
});

app.set('io', io);

io.on('connection', socket => {
  socket.on('join-room', async (slug) => {
      const room = await roomsModels.findOne({ slug });

      if (!room) return;

      if (socket.data.roomSlug) {
          socket.leave(socket.data.roomSlug);
      }

      socket.join(slug);
      socket.data.roomSlug = slug;
  });
});

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, '../public')));

app.use('/api', indexRouter);
app.use('/api/rooms', roomsRouter);
app.use('/api/rooms/:slug', messageRouter);

app.use(function(req: Request, res: Response, next: NextFunction) {
  next(createError(404));
});

app.use(errorMiddleware);

const startServer = async () => {
    await connectDB();
    server.listen(port, () => {
        console.log(`le serveur démarré sur le port : ${port}`);
    });
};
startServer();

export default app;
