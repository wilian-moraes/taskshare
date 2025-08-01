import {PrismaClient} from '@prisma/client';
import { Request, Response } from "express";

const prisma = new PrismaClient();

export class commentController {
    static async getComments(req: Request, res: Response) {
        const { taskId } = req.params;

        try {
            const comments = await prisma.comment.findMany({
                where: {
                    taskId: taskId
                },
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true
                        }
                    }
                }
            })

            return res.status(201).json(comments)
        } catch (error) {
            return res.status(500).json({message: 'Erro ao buscar os comentários.'})
        }
    }

    static async postComments(req: Request, res: Response) {
        const { taskId } = req.params;
        const { content } = req.body;
        const userId = req.userId;

        try {
            const comments = await prisma.comment.create({
                data: {
                    content,
                    taskId,
                    userId,
                },
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true
                        }
                    }
                }
            })

            return res.status(201).json(comments)
        } catch (error) {
            return res.status(500).json({message: 'Erro ao inserir o comentário.'})
        }
    }
}