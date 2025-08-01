import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import Modal from "../components/Modal";
import Tabs from "../components/Tabs";

interface User {
  id: string;
  name: string;
}

interface Task {
  id: string;
  title: string;
  completed: boolean;
  listId: string;
}

interface TaskList {
  id: string;
  title: string;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
  tasks: Task[];
  shares: ListShare[];
}

interface ListShare {
  id: string;
  listId: string;
  userId: string;
  user: User;
}

interface Comment {
  id: string;
  content: string;
  taskId: string;
  user: User;
}

export default function Dashboard() {
  const [selectedTaskList, setSelectedTaskList] = useState<TaskList | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [userName, setUserName] = useState<User | null>(null);
  const [users, setUsers] = useState<User[] | null>(null);
  const [comments, setComments] = useState<Comment[] | null>(null);
  const [taskLists, setTaskLists] = useState<TaskList[]>([]);
  const [taskListTitle , setTaskListTitle] = useState('');
  const [taskTitle , setTaskTitle] = useState('');
  const [selectedUserId, setSelectedUserId] = useState('');
  const [contentComment , setContentComment] = useState('');
  const [modalState, setModalState] = useState({
    showTask: false,
    createTaskList: false,
    editTitleTaskList: false,
    createTask: false,
    editTask: false,
    shareTaskList: false,
    commentTask: false,
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (selectedTaskList && modalState.createTaskList) {
      setTaskListTitle('');
    }else if (selectedTaskList){
      setTaskListTitle(selectedTaskList.title);
    }
  }, [selectedTaskList, modalState]);

  useEffect(() => {
    if (selectedTask && modalState.createTask) {
      setTaskTitle('');
    }else if (selectedTask){
      setTaskTitle(selectedTask.title);
    }
  }, [selectedTask, modalState]);

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL;

    async function fetchUser() {
      try {
        const response = await fetch(`${apiUrl}/api/auth/me`, {
          credentials: 'include'
        });
          if (response.status === 401) {
            navigate('/');
          return;
        }
        if (!response.ok) throw new Error('Falha ao buscar usuário');
        const data = await response.json() as User;
        setUserName(data);
      } catch (err) {
        console.error(err);
        navigate('/');
      }
    }

    async function fetchLists() {
      try {
        const response = await fetch(`${apiUrl}/api/lists`, {
          credentials: 'include'
        });
        if (!response.ok) throw new Error('Falha ao buscar as listas');
        const data = await response.json() as TaskList[];
        setTaskLists(data);
      } catch (err) {
        if (err instanceof Error) {
          alert(err.message);
        }
      }
    }
    fetchUser();
    fetchLists();
  }, [navigate]);

  const toggleModal = (name: keyof typeof modalState, open: boolean, data?: TaskList | Task) => {
    if(open){
      switch (name) {
        case "showTask":
          if(data) setSelectedTaskList(data as TaskList);
          break;
        case "editTitleTaskList":
          if(data) setSelectedTaskList(data as TaskList);
          break;
        case "editTask":
          if(data) setSelectedTask(data as Task);
          break;
        case "shareTaskList":
          getUsers();
          if(data) setSelectedTaskList(data as TaskList);
          break;
        case "commentTask":
          getComments(data as Task);
          if(data) setSelectedTask(data as Task);
          break;
      }
    }
    setModalState((prev) => ({ ...prev, [name]: open }));
  };

  const handleLogout = async () => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      const response = await fetch(`${apiUrl}/api/auth/logout`, {
        method: "post",
        headers: { "Content-Type": "application/json" },
        credentials: 'include'
      })

      if (!response.ok) {
        const { message } = await response.json();
        throw new Error(message || "Erro ao fazer logout");
      }

      navigate("/")

    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      } else {
        alert('Ocorreu um erro inesperado.');
      }
    }
  }

  const removeTaskList = async (id: string) => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      const response = await fetch(`${apiUrl}/api/lists/${id}`, {
        method: "delete",
        headers: { "Content-Type": "application/json" },
        credentials: 'include'
      })

      if (!response.ok) {
        const { message } = await response.json();
        throw new Error(message || "Erro ao deletar a lista");
      }

      setTaskLists((prev) => prev.filter((list) => list.id !== id));

    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      } else {
        alert('Ocorreu um erro inesperado.');
      }
    }
  }

  const handleToggleTask = async (id: string) => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      const response = await fetch(`${apiUrl}/api/tasks/${id}/toggle`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: 'include'
      })

      if (!response.ok) {
        const { message } = await response.json();
        throw new Error(message || "Erro ao atualizar tarefa");
      }

      const updatedTask = await response.json() as Task;

      setTaskLists((prev) =>
        prev.map((list) => ({
          ...list,
          tasks: list.tasks.map((task) =>
            task.id === updatedTask.id ? updatedTask : task
          ),
        }))
      );

      setSelectedTaskList((prev) =>
        prev
          ? {
              ...prev,
              tasks: prev.tasks.map((task) =>
                task.id === updatedTask.id ? updatedTask : task
              ),
            }
          : null
      );

    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      } else {
        alert('Ocorreu um erro inesperado.');
      }
    }
  }

  const removeTask = async (id: string) => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      const response = await fetch(`${apiUrl}/api/tasks/${id}`, {
        method: "delete",
        headers: { "Content-Type": "application/json" },
        credentials: 'include'
      })

      if (!response.ok) {
        const { message } = await response.json();
        throw new Error(message || "Erro ao deletar a tarefa");
      }

      setTaskLists((prev) =>
        prev.map((list) => ({
          ...list,
          tasks: list.tasks.filter((task) => task.id !== id),
        }))
      );

      setSelectedTaskList((prev) => {
        if (!prev) return null;

        return {
          ...prev,
          tasks: prev.tasks.filter((task) => task.id !== id),
        };
      });

    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      } else {
        alert('Ocorreu um erro inesperado.');
      }
    }
  }

  const getUsers = async () => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      const response = await fetch(`${apiUrl}/api/auth/users`, {
        method: "get",
        headers: { "Content-Type": "application/json" },
        credentials: 'include'
      })

      if (!response.ok) {
        const { message } = await response.json();
        throw new Error(message || "Erro ao deletar a lista");
      }

      const getUsers = await response.json() as User[];

      setUsers(getUsers)

    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      } else {
        alert('Ocorreu um erro inesperado.');
      }
    }
  }

  const removeUserShared = async (listId: string, userId: string) => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      const response = await fetch(`${apiUrl}/api/lists/${listId}/share/${userId}`, {
        method: "delete",
        headers: { "Content-Type": "application/json" },
        credentials: 'include',
        body: JSON.stringify({ currentUserId: userName?.id }),
      })

      if (!response.ok) {
        const { message } = await response.json();
        throw new Error(message || "Erro ao deletar o compartilhamento.");
      }

      setTaskLists((prev) =>
        prev.map((list) => {
          if (list.id === listId) {
            return {
              ...list,
              shares: list.shares.filter((share) => share.userId !== userId),
            };
          }
          return list;
        })
      );

      setSelectedTaskList((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          shares: prev.shares.filter((share) => share.userId !== userId),
        };
      });

    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      } else {
        alert('Ocorreu um erro inesperado.');
      }
    }
  }

  const getComments = async (task: Task) => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      const response = await fetch(`${apiUrl}/api/tasks/${task.id}/comments`, {
        method: "get",
        headers: { "Content-Type": "application/json" },
        credentials: 'include'
      })

      if (!response.ok) {
        const { message } = await response.json();
        throw new Error(message || "Erro ao deletar a lista");
      }

      const getComments = await response.json() as Comment[];

      setComments(getComments);

    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      } else {
        alert('Ocorreu um erro inesperado.');
      }
    }
  }

  const handleModalSubmit = async (name: keyof typeof modalState, data?: TaskList | Task) => {
    const apiUrl = import.meta.env.VITE_API_URL;

    switch (name) {
      case "createTaskList":
        try {
          const response = await fetch(`${apiUrl}/api/lists`, {
            method: "post",
            headers: { "Content-Type": "application/json" },
            credentials: 'include',
            body: JSON.stringify({ title: taskListTitle }),
          })

          if (!response.ok) {
            const { message } = await response.json();
            throw new Error(message || "Erro ao criar lista de tarefas");
          }

          const newList = await response.json() as TaskList;
          setTaskLists((prev) => [...prev, newList ]);

        } catch (error) {
          if (error instanceof Error) {
            alert(error.message);
          } else {
            alert('Ocorreu um erro inesperado.');
          }
        }
        break;

      case "editTitleTaskList":
        if (!data || !('tasks' in data)) {
          alert("Dados da lista inválidos.");
          return;
        }

        try {
          const response = await fetch(`${apiUrl}/api/lists/${data.id}`, {
            method: "put",
            headers: { "Content-Type": "application/json" },
            credentials: 'include',
            body: JSON.stringify({ title: taskListTitle }),
          })

          if (!response.ok) {
            const { message } = await response.json();
            throw new Error(message || "Erro ao atualizar o título");
          }

          setTaskLists((prev) =>
            prev.map((list) =>
              list.id === data.id
                ? { ...list, title: taskListTitle }
                : list
            )
          );

        } catch (error) {
          if (error instanceof Error) {
            alert(error.message);
          } else {
            alert('Ocorreu um erro inesperado.');
          }
        }
        break;

      case "createTask":
        if (!data || !('tasks' in data)) {
          alert("Dados da lista inválidos para criar tarefa.");
          return; 
        }

        try {
          const response = await fetch(`${apiUrl}/api/lists/${data.id}/tasks`, {
            method: "post",
            headers: { "Content-Type": "application/json" },
            credentials: 'include',
            body: JSON.stringify({ title: taskTitle }),
          })

          if (!response.ok) {
            const { message } = await response.json();
            throw new Error(message || "Erro ao atualizar o título");
          }

          const newTask = await response.json() as Task;

          setTaskLists((prev) =>
            prev.map((list) =>
              list.id === data.id
                ? { ...list, tasks: [...list.tasks, newTask] }
                : list
            )
          );

          setSelectedTaskList((prev) => {
            if (!prev) return null;

            return { ...prev, tasks: [...prev.tasks, newTask] };
          });

        } catch (error) {
          if (error instanceof Error) {
            alert(error.message);
          } else {
            alert('Ocorreu um erro inesperado.');
          }
        }
        break;

      case "editTask":
        if (!data || 'tasks' in data) {
          alert("Dados da tarefa inválidos.");
          return;
        }

        try {
          const response = await fetch(`${apiUrl}/api/tasks/${data.id}`, {
            method: "put",
            headers: { "Content-Type": "application/json" },
            credentials: 'include',
            body: JSON.stringify({ title: taskTitle }),
          })

          if (!response.ok) {
            const { message } = await response.json();
            throw new Error(message || "Erro ao atualizar tarefa");
          }

          const updatedTask = await response.json() as Task;

          setTaskLists((prev) =>
            prev.map((list) => ({
              ...list,
              tasks: list.tasks.map((task) =>
                task.id === updatedTask.id ? updatedTask : task
              ),
            }))
          );

          setSelectedTaskList((prev) =>
            prev
              ? {
                  ...prev,
                  tasks: prev.tasks.map((task) =>
                    task.id === updatedTask.id ? updatedTask : task
                  ),
                }
              : null
          );

        } catch (error) {
          if (error instanceof Error) {
            alert(error.message);
          } else {
            alert('Ocorreu um erro inesperado.');
          }
        }
        break;

      case "shareTaskList":
        if (!data || !('tasks' in data)) {
          alert("Dados da lista para compartilhar inválidos.");
          return;
        }

        try {
          const response = await fetch(`${apiUrl}/api/lists/${data.id}/share`, {
            method: "post",
            headers: { "Content-Type": "application/json" },
            credentials: 'include',
            body: JSON.stringify({ userId: selectedUserId }),
          })

          if (!response.ok) {
            const { message } = await response.json();
            throw new Error(message || "Erro ao compartilhar lista");
          }

            const newShare = await response.json() as ListShare;

            setSelectedTaskList((prev) => {
                if (!prev) return prev;
                return {
                    ...prev,
                    shares: [...prev.shares, newShare]
                };
            });

            setTaskLists(prev =>
                prev.map(list =>
                    list.id === data.id ? { ...list, shares: [...list.shares, newShare] } : list
                )
            );

        } catch (error) {
          if (error instanceof Error) {
            alert(error.message);
          } else {
            alert('Ocorreu um erro inesperado.');
          }
        }
        break;

      case "commentTask":
        if (!data || 'tasks' in data) {
          alert("Comentario da tarefa inválido.");
          return;
        }

        try {
          const response = await fetch(`${apiUrl}/api/tasks/${data.id}/comments`, {
            method: "post",
            headers: { "Content-Type": "application/json" },
            credentials: 'include',
            body: JSON.stringify({ content: contentComment }),
          })

          if (!response.ok) {
            const { message } = await response.json();
            throw new Error(message || "Erro ao compartilhar lista");
          }

          const newComment = await response.json() as Comment;

          setComments((prev) => [...(prev || []), newComment]);
          
          setContentComment('');

        } catch (error) {
          if (error instanceof Error) {
            alert(error.message);
          } else {
            alert('Ocorreu um erro inesperado.');
          }
        }
        break;
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-purple-200">
      <header className="flex items-center justify-between bg-white p-4 text-black">
        <Link to="/dashboard">
          <span className="font-semibold text-xl bg-gradient-to-br from-blue-600 to-purple-500 text-transparent bg-clip-text">TaskShare</span>
        </Link>
        {userName && <span className="font-medium text-gray-800">Olá, {userName.name}</span>}
        <button onClick={handleLogout} className="flex items-center gap-2 cursor-pointer hover:font-semibold">
          Sair
        </button>
      </header>

      <div className="flex justify-between items-center px-5 mt-4">
        <span className="font-semibold text-xl">Listas de tarefas</span>
        <button
            onClick={(e) => {
              e.stopPropagation();
              toggleModal("createTaskList", true);
            }}
          className="cursor-pointer bg-white rounded-xl text-purple-500 shadow hover:shadow-lg transition-all p-2 px-6"
        >
          Nova lista
        </button>
      </div>

      <motion.div
        layout
        className="flex-1 p-4 grid gap-4 grid-cols-1 sm:grid-cols-4 sm:grid-rows-4"
      >
        {taskLists.map((list) => (
          <motion.div
            layoutId={list.id}
            key={list.id}
            onClick={() => toggleModal("showTask", true, list)}
            className="cursor-pointer bg-white rounded-xl shadow hover:shadow-lg transition-all p-6 flex flex-col justify-between text-left"
          >
            <div className="flex justify-between mb-3">
              <h2
                onClick={(e) => {
                  e.stopPropagation();
                  toggleModal("editTitleTaskList", true, list); 
                }}
                className="font-bold text-lg text-gray-800 truncate hover:text-gray-500"
              >
                {list.title}
              </h2>
              {userName && list.ownerId === userName.id && (
                <div className="flex items-center gap-3">
                  <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleModal("shareTaskList", true, list);
                      }}
                    className="text-red-500 text-lg leading-none cursor-pointer hover:text-red-800 transition-colors"
                  >
                    📤
                  </button>
                  <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeTaskList(list.id);
                      }}
                    className="text-red-500 text-xl leading-none cursor-pointer hover:text-red-800 transition-colors"
                  >
                    ✕
                  </button>
                </div>
              )}
            </div>
            <div className="flex-grow">
              <ul className="space-y-1">
                {list.tasks.slice(0, 3).map((task) => (
                  <li key={task.id} className="text-sm text-gray-600 flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${task.completed ? 'bg-green-400' : 'bg-gray-300'}`}></span>
                    <span className={task.completed ? 'line-through text-gray-400' : ''}>{task.title}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="mt-3 text-center">
              {list.tasks.length > 3 && (
                <p className="text-xs text-blue-400 font-semibold">
                  Ver mais
                </p>
              )}
              {list.tasks.length === 0 && (
                  <p className="text-sm text-gray-400 italic">Nenhuma tarefa.</p>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <AnimatePresence>
        {modalState.showTask && selectedTaskList && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center z-50 bg-black/40 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              layoutId={selectedTaskList.id}
              className="bg-white w-11/12 h-11/12 rounded-2xl p-6 relative shadow-xl overflow-y-auto"
            >
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold text-gray-800">{selectedTaskList.title}</h2>
                <button
                  onClick={() => toggleModal("showTask", false)}
                  className="text-gray-500 text-2xl leading-none cursor-pointer hover:text-black transition-colors"
                >
                  ✕
                </button>
              </div>

              <div className="overflow-y-auto space-y-3">
                {selectedTaskList.tasks.length > 0 ? (
                  selectedTaskList.tasks.map(task => (
                    <div 
                      key={task.id}
                      className={`p-3 rounded-lg flex items-center gap-3 ${
                        userName?.id === selectedTaskList.ownerId 
                          ? 'cursor-pointer' 
                          : ''
                      } ${task.completed ? 'bg-green-100 hover:bg-green-300 text-gray-500' : 'bg-gray-100 hover:bg-gray-300'}`}
                      onClick={() => {
                        if (userName?.id === selectedTaskList.ownerId) {
                          handleToggleTask(task.id);
                        }
                      }}
                    >
                      <span className={`flex-1 ${task.completed ? 'line-through' : ''}`}>
                        {task.title}
                      </span>

                      {userName && selectedTaskList.ownerId === userName.id && (
                        <div className="flex items-center gap-3">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleModal("commentTask", true, task);
                            }}
                            className="cursor-pointer"
                          >
                            💬
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleModal("editTask", true, task);
                            }}
                            className="cursor-pointer"
                          >
                            ✏️
                          </button>
                          <button
                              onClick={(e) => {
                                e.stopPropagation();
                                removeTask(task.id);
                              }}
                            className="text-red-500 text-xl leading-none cursor-pointer hover:text-red-800 transition-colors"
                          >
                            ✕
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 italic text-center py-4">Nenhuma tarefa nesta lista.</p>
                )}
              </div>
              
              {userName && selectedTaskList.ownerId === userName.id && (
                <div className="absolute bottom-5 right-5">
                  <button
                    onClick={() => toggleModal("createTask", true)}
                    className="w-14 h-14 flex justify-center text-center text-white text-4xl leading-none cursor-pointer p-2 rounded-full bg-purple-300 hover:bg-purple-500 transition-colors"
                  >
                    +
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {modalState.createTaskList && (
        <Modal title="Criar lista" buttonText="Criar" onClose={() => toggleModal("createTaskList", false)} onSubmit={() => handleModalSubmit("createTaskList")}>
          <div>
            <input
              type="text"
              name="nameTaskList"
              id="nameTaskList"
              value={taskListTitle}
              onChange={(e) => setTaskListTitle(e.target.value)}
              className="bg-transparent border-b-2 border-gray-300 p-2 w-full focus:outline-none focus:border-pink-500 transition-colors"/>
          </div>
        </Modal>
      )}

      {modalState.editTitleTaskList && (
        <Modal title="Editar título da lista" buttonText="Editar" onClose={() => toggleModal("editTitleTaskList", false)} onSubmit={() => handleModalSubmit("editTitleTaskList", selectedTaskList!)}>
          <div>
            <input
              type="text"
              name="nameTaskList"
              id="nameTaskList"
              value={taskListTitle}
              onChange={(e) => setTaskListTitle(e.target.value)}
              className="bg-transparent border-b-2 border-gray-300 p-2 w-full focus:outline-none focus:border-pink-500 transition-colors"/>
          </div>
        </Modal>
      )}

      {modalState.createTask && (
        <Modal title="Criar tarefa" buttonText="Criar" onClose={() => toggleModal("createTask", false)} onSubmit={() => handleModalSubmit("createTask", selectedTaskList!)}>
          <div>
            <label htmlFor="nameTask" className="text-sm font-medium text-gray-700">Título</label>
            <input
              type="text"
              name="nameTask"
              id="nameTask"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              className="bg-transparent border-b-2 border-gray-300 p-2 w-full focus:outline-none focus:border-pink-500 transition-colors"/>
          </div>
        </Modal>
      )}

      {modalState.editTask && (
        <Modal title="Edtiar Tarefa" buttonText="Editar" onClose={() => toggleModal("editTask", false)} onSubmit={() => handleModalSubmit("editTask", selectedTask!)}>
          <div>
            <label htmlFor="nameTask" className="text-sm font-medium text-gray-700">Título</label>
            <input
              type="text"
              name="nameTask"
              id="nameTask"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              className="bg-transparent border-b-2 border-gray-300 p-2 w-full focus:outline-none focus:border-pink-500 transition-colors"/>
          </div>
        </Modal>
      )}

      {modalState.shareTaskList && (
        <Modal title={`Compartilhar ${taskListTitle}`}  buttonText="Compartilhar" onClose={() => toggleModal("shareTaskList", false)} onSubmit={() => handleModalSubmit("shareTaskList", selectedTaskList!)}>
          <Tabs
            tabs={[
              {
                label: "Compartilhar",
                content: (
                  <div>
                    {users && users.length === 0 ? (
                      <span className="text-gray-500 italic">Nenhum usuário ainda</span>
                    ) : users && (
                      <select 
                        className="border p-2 rounded w-full cursor-pointer"
                        value={selectedUserId}
                        onChange={(e) => setSelectedUserId(e.target.value)}
                      >
                        {users.map((user, index) => ( 
                          <option key={index} value={user.id}>{user.name}</option>
                        ))}
                      </select>
                    )}
                  </div>
                ),
              },
              {
                label: "Usuários com acesso",
                content: (
                  <ul className="text-sm flex flex-col gap-2">
                    {selectedTaskList && selectedTaskList.shares.map((share, index) => (
                      <li key={index} className="flex justify-between">
                        <span>{share.user.name}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeUserShared(share.listId, share.userId);
                          }}
                          className="text-red-500 text-sm leading-none cursor-pointer hover:text-red-800 transition-colors"
                        >
                          Remover
                        </button>
                      </li>
                    ))}
                  </ul>
                ),
              },
            ]}
          />
        </Modal>
      )}

      {modalState.commentTask && (
        <Modal title={`Comentarios ${taskTitle}`}  buttonText="Anotar" onClose={() => toggleModal("commentTask", false)} onSubmit={() => handleModalSubmit("commentTask", selectedTask!)}>
          <Tabs
            tabs={[
              {
                label: "Comentar",
                content: (
                  <div>
                    <textarea
                      name="contentComment"
                      id="contentComment"
                      value={contentComment}
                      onChange={(e) => setContentComment(e.target.value)}
                      className="bg-transparent border-b-2 border-gray-300 p-2 w-full focus:outline-none focus:border-pink-500 transition-colors"/>
                  </div>
                ),
              },
              {
                label: "Comentarios",
                content: (
                  <ul className="text-sm flex flex-col gap-2">
                    {comments && comments.map((comment, index) => (
                      <li key={index} className="flex justify-between border rounded-md p-3 border-gray-500">
                        <span className="text-sm">{comment.content}</span>
                        <span className="text-gray-500 italic">{comment.user.name}</span>
                      </li>
                    ))}
                  </ul>
                ),
              },
            ]}
          />
        </Modal>
      )}
    </div>
  );
}