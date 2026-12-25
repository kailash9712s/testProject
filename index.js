import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { httpServerHandler } from 'cloudflare:node';
import { router } from './src/Routes/route.js';

const app = express();

const frontendUrl = [
  'https://www.satshreesteel.in',
  'https://satshreesteel.in'
];

app.use(cors({
  origin: frontendUrl,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
}));

app.use(express.json());
app.use("/api/v1/user", router);
app.get('/', (req, res) => {
  res.send('Server start successfully 🚀🚀');
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server listen on http://localhost:${PORT}`);
});


export default httpServerHandler({ port: PORT });
