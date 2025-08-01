import {PrismaClient} from '@prisma/client';
import { Request, Response } from "express";

const prisma = new PrismaClient();

export class listController {
    static async getList(req: Request, res: Response) {
        const userId = req.userId;

        try {
            const lists = await prisma.taskList.findMany({
                where: {
                    OR: [
                        { ownerId: userId },
                        { shares: { some: { userId } } },
                    ],
                },
                include: { 
                    tasks: true,
                    shares: {
                        include: {
                            user: {
                                select: {
                                    id: true,
                                    name: true
                                }
                            }
                        }
                    }
                 },
            })

            return res.status(200).json(lists)
        } catch (error) {
            return res.status(500).json({message: "Erro ao buscar as listas."})
        }
    }

    static async postList(req: Request, res: Response) {
        const { title } = req.body;
        const userId = req.userId;

        try {
            if (!title) {
                return res.status(400).json({ message: 'Título da lista de tarefas é obrigatório.' });
            }

            const list = await prisma.taskList.create({
                data: {
                    title,
                    ownerId: userId
                },
                include: { 
                    tasks: true,
                    shares: {
                        include: {
                            user: {
                                select: {
                                    id: true,
                                    name: true
                                }
                            }
                        }
                    }
                 },
            })

            return res.status(200).json(list)
        } catch (error) {
            return res.status(500).json({message: "Erro ao inserir a lista."})
        }
    }

    static async updateList(req: Request, res: Response) {
        const { id } = req.params;
        const { title } = req.body;
        
        try {
            if (!title) {
                return res.status(400).json({ message: 'Título da lista de tarefas é obrigatório.' });
            }

            const list = await prisma.taskList.update({
                where: {
                    id,
                },
                data: {
                    title
                },
                include: { 
                    tasks: true,
                    shares: {
                        include: {
                            user: {
                                select: {
                                    id: true,
                                    name: true
                                }
                            }
                        }
                    }
                },
            })

            return res.status(200).json(list)
        } catch (error) {
            return res.status(500).json({message: "Erro ao atualizar a lista."})
        }
    }

    static async deleteList(req: Request, res: Response) {
        const { id } = req.params;
        const userId = req.userId;
        
        try {
            const list = await prisma.taskList.findUnique({
                where: {
                    id
                }
            })

            if (!list) {
                return res.status(404).json({ error: 'Lista não encontrada.' });
            }

            if (list.ownerId !== userId) {
                return res.status(403).json({ error: 'Você não está habilitado para remover esta lista.' });
            }

            await prisma.taskList.delete({
                where: { 
                    id
                },
            });

            return res.status(200).json({message: "Lista deletada."})
        } catch (error) {
            return res.status(500).json({message: "Erro ao deletar a lista."})
        }
    }

    static async postListShare(req: Request, res: Response) {
        const { id: listId } = req.params;
        const { userId } = req.body;
        
        try {
            const alreadyShared = await prisma.listShare.findFirst({
                where: { 
                    listId, 
                    userId
                }
            });

            if (alreadyShared) {
                return res.status(400).json({ error: 'Usuário já tem acesso à lista' });
            }

            const share = await prisma.listShare.create({
                data: {
                    listId,
                    userId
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

            return res.status(200).json(share)
        } catch (error) {
            return res.status(500).json({message: "Erro ao inserir lista compartilhada."})
        }
    }

    static async deleteListShare(req: Request, res: Response) {
        const { id: listId, userId } = req.params;
        const currentUserId = req.userId;

        try {
            const list = await prisma.taskList.findUnique({ where: { id: listId } });

            if (!list || list.ownerId !== currentUserId) {
                return res.status(403).json({ error: 'Acesso negado ou lista não encontrada' });
            }

            await prisma.listShare.deleteMany({
                where: {
                listId,
                userId,
                },
            });

            return res.status(200).json({message: "Lista compartilhada deletada."})
        } catch (error) {
            return res.status(500).json({message: "Erro ao deletar lista compartilhada."})
        }
    }
}