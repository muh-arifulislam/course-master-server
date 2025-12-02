import express from 'express';
import cors from 'cors';
const app = express();

//parsers
app.use(express.json());

app.use(
  cors({
    origin: ['http://localhost:5173', 'http://localhost:5174'],
    credentials: true,
  }),
);

app.get('/test', async (req, res) => {
  res.status(200).json({
    message: 'test',
    data: null,
  });
});

export default app;
