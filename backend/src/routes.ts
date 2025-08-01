import { Router } from 'express';
import { verifyJWT } from './middlewares/validateJWT';
import { authController } from './controllers/authController';
import { listController } from './controllers/listController';
import { taskController } from './controllers/taskController';
import { commentController } from './controllers/commentController';

const routes = Router()


//Autenticação
routes.post('/api/auth/register', authController.register )
routes.post('/api/auth/login', authController.login )
routes.post('/api/auth/logout', verifyJWT, authController.logout)
routes.get('/api/auth/me', verifyJWT, authController.getUser)
routes.get('/api/auth/users', verifyJWT, authController.getUsers)

//Listas
routes.get('/api/lists', verifyJWT, listController.getList)
routes.post('/api/lists', verifyJWT, listController.postList)
routes.put('/api/lists/:id', verifyJWT, listController.updateList)
routes.delete('/api/lists/:id', verifyJWT, listController.deleteList)
routes.post('/api/lists/:id/share', verifyJWT, listController.postListShare)
routes.delete('/api/lists/:id/share/:userId', verifyJWT, listController.deleteListShare)

//Tarefas
routes.get('/api/lists/:listId/tasks', verifyJWT, taskController.getTaskList)
routes.post('/api/lists/:listId/tasks', verifyJWT, taskController.postTaskList)
routes.put('/api/tasks/:id', verifyJWT, taskController.updateTask)
routes.delete('/api/tasks/:id', verifyJWT, taskController.deleteTask)
routes.patch('/api/tasks/:id/toggle', verifyJWT, taskController.patchTask)

//Comentarios
routes.get('/api/tasks/:taskId/comments', verifyJWT, commentController.getComments)
routes.post('/api/tasks/:taskId/comments', verifyJWT, commentController.postComments)

export default routes