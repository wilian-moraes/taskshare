import {PrismaClient} from '@prisma/client';
import { Request, Response } from "express";

const prisma = new PrismaClient();

export class taskController {
    static async getTaskList(req: Request, res: Response) {
        const { listId } = req.params;

        try {
            const tasks = await prisma.task.findMany({
                where: {
                    listId
                }
            })

            return res.status(201).json(tasks)
        } catch (error) {
            return res.status(500).json({message: 'Erro ao buscar as listas de tarefas.'})
        }
    }

    static async postTaskList(req: Request, res: Response) {
        const { listId } = req.params;
        const { title } = req.body;

        try {
            if (!title) {
                return res.status(400).json({ message: 'Título da tarefa é obrigatório.' });
            }
            
            const task = await prisma.task.create({
                data: {
                    listId,
                    title
                }
            })

            return res.status(201).json(task)
        } catch (error) {
            return res.status(500).json({message: 'Erro ao inserir lista de tarefas.'})
        }
    }

    static async updateTask(req: Request, res: Response) {
        const { id } = req.params;
        const { title } = req.body;

        try {
            if (!title) {
                return res.status(400).json({ message: 'Título da tarefa é obrigatório.' });
            }

            const task = await prisma.task.update({
                where: {
                    id,
                },
                data: {
                    title,
                }
            })

            return res.status(201).json(task)
        } catch (error) {
            return res.status(500).json({message: 'Erro ao atualizar tarefa.'})
        }
    }

    static async deleteTask(req: Request, res: Response) {
        const { id } = req.params;

        try {
            const task = await prisma.task.findUnique({ where: { id } });

            if (!task) {
                return res.status(404).json({ message: 'Tarefa não encontrada' });
            }

            await prisma.task.delete({ where: { id } });
      
            return res.status(201).json({message: 'Tarefa deletada.'})
        } catch (error) {
            return res.status(500).json({message: 'Erro ao deletar tarefa.'})
        }
    }

    static async patchTask(req: Request, res: Response) {
        const { id } = req.params;

        try {
            const task = await prisma.task.findUnique({ where: { id } });

            if (!task) return res.status(404).json({ message: 'Tarefa não encontrada' });

            const updated = await prisma.task.update({
                where: {
                    id
                },
                data: {
                    completed: !task.completed
                },
            });

            return res.status(201).json(updated)
        } catch (error) {
            return res.status(500).json({message: 'Erro ao atualizar tarefa.'})
        }
    }
}