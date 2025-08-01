import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

declare global {
  namespace Express {
    export interface Request {
      userId: string;
    }
  }
}

interface TokenPayload {
  id: string;
  iat: number;
  exp: number;
}

export function verifyJWT(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: 'Token de autenticação não fornecido.' });
  }

  // const [, token] = authorization.split(' ');

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('Chave secreta JWT não foi definida!');
  }

  try {
    const data = jwt.verify(token, secret);
    const { id } = data as TokenPayload;

    req.userId = id;

    return next();
  } catch (e) {
    return res.status(401).json({ message: 'Token inválido ou expirado.' });
  }
}