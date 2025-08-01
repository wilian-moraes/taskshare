import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import routes from './routes'
import cookieParser from 'cookie-parser';

dotenv.config();

const app = express();
app.use(cors({
  origin: process.env.SITE_URL,
  credentials: true
}));
app.use(cookieParser());
app.use(express.json());

app.use(routes);

const PORT = process.env.PORT || 3333;
app.listen(PORT, () => console.log(`Rodando na porta ${PORT}`));
