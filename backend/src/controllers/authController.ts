import {PrismaClient} from '@prisma/client';
import { Request, Response } from "express";
import { hash, compare } from 'bcrypt';
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();

export class authController {
    static async register(req: Request, res: Response) {
        const { name, email, password } = req.body;

        try {

            if (!name || !email || !password) {
                return res.status(400).json({ message: 'Todos os campos são obrigatórios.' });
            }

            const userExist = await prisma.user.findUnique({where: {email}});
            if(userExist){
                return res.status(400).json({ message: 'Email já cadastrado.'})
            }

            const passwordHash = await hash(password, 8);

            const user = await prisma.user.create({
                data: {
                    name,
                    email,
                    password: passwordHash
                }
            })

            const userResponse = { id: user.id, name: user.name, email: user.email };

            return res.status(201).json(userResponse);
        } catch (error) {
              return res.status(500).json({ message: "Erro ao realizar o cadastro." });
        }
    }

    static async login(req: Request, res: Response) {
        const { email, password } = req.body;

        try {

            if (!email || !password) {
                return res.status(400).json({ message: 'Email e senha são obrigatórios.' });
            }

            const user = await prisma.user.findUnique({ where: { email } });
            if (!user) {
                return res.status(401).json({ message: 'Credenciais inválidas.' });
            }

            const isPasswordCorrect = await compare(password, user.password);
            if (!isPasswordCorrect) {
                return res.status(401).json({ message: 'Credenciais inválidas.' });
            }

            const secret = process.env.JWT_SECRET;
            if (!secret) {
                throw new Error('Token não foi definido!');
            }

            const token = jwt.sign({ id: user.id }, secret,  { expiresIn: '24h' });

            res.cookie('token', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                maxAge: 24 * 60 * 60 * 1000,
            });

            return res.status(200).json({
                user: { id: user.id, name: user.name, email: user.email },
                token,
            });

        } catch (error) {
              return res.status(500).json({ message: "Erro ao realizar o login." }); 
        }
    }
    
    static async logout(req: Request, res: Response) {
        res.clearCookie('token', { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production' });
        return res.status(200).json({ message: 'Logout realizado com sucesso' });
    }

    static async getUser(req: Request, res: Response) {
        const userId = req.userId

        try {
            const user = await prisma.user.findUnique({
                where: {
                    id: userId,
                },
                select: {
                    id: true,
                    name: true,
                    email: true,
                    createdAt: true,
                }
            })

            if(!user){
                return res.status(404).json({message: 'Usuário não encontrado.'});
            }

            return res.status(200).json(user);
        } catch (error) {
            return res.status(500).json({ message: 'Erro ao buscar usuário.' });
        }
    }

    static async getUsers(req: Request, res: Response) {
        const userId = req.userId

        try {
            const users = await prisma.user.findMany({
                where: {
                    NOT: {
                        id: userId
                    }
                },
                select: {
                    id: true,
                    name: true,
                }
            })

            if(!users){
                return res.status(404).json({message: 'Nehnum usuário encontrado.'});
            }

            return res.status(200).json(users);
        } catch (error) {
            return res.status(500).json({ message: 'Erro ao buscar usuários.' });
        }
    }
}