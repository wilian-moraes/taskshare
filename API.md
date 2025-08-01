# 📚 Documentação da API - TaskShare

Este documento descreve todos os endpoints da API RESTful para a aplicação TaskShare.

**🌐 URL Base**: `http://localhost:3333/api`

---

## 🔐 1. Autenticação

A API utiliza autenticação baseada em JSON Web Tokens (JWT) enviados através de **cookies**.

### 🔁 Fluxo de Autenticação:
1.  O cliente envia uma requisição `POST /auth/login` com email e senha.
2.  Se as credenciais estiverem corretas, o servidor gera um token JWT e o envia de volta para o cliente dentro de um **cookie `httpOnly`** chamado `token`.
3.  Para todas as requisições subsequentes a endpoints protegidos, o navegador anexa automaticamente o cookie `token`.
4.  Um middleware no servidor intercepta a requisição, lê o cookie, valida o token e, se for válido, identifica o usuário e permite que a requisição prossiga.

Se o cookie `token` não for enviado, for inválido ou estiver expirado, a API retornará um erro **`401 Unauthorized`**.

---

## 👤 2. Endpoints de Autenticação e Usuários

Endpoints relacionados ao registro, login e gerenciamento de sessão e usuários.

### Registrar Novo Usuário
-   **Endpoint**: `POST /auth/register`
-   **Descrição**: Cria um novo usuário no sistema.
-   **Body (JSON)**:
    ```json
    {
      "name": "Novo Usuário",
      "email": "email@exemplo.com",
      "password": "senhaSegura123"
    }
    ```
-   **Resposta de Sucesso (`201 Created`)**:
    ```json
    {
      "id": "...",
      "name": "Novo Usuário",
      "email": "email@exemplo.com"
    }
    ```

### Login de Usuário
-   **Endpoint**: `POST /auth/login`
-   **Descrição**: Autentica um usuário e retorna um cookie de sessão.
-   **Body (JSON)**:
    ```json
    {
      "email": "email@exemplo.com",
      "password": "senhaSegura123"
    }
    ```
-   **Resposta de Sucesso (`200 OK`)**: Retorna o objeto do usuário logado.

### Logout de Usuário
-   **Endpoint**: `POST /auth/logout`
-   **Descrição**: Limpa o cookie de sessão do usuário.
-   **Autenticação**: Requerida.
-   **Resposta de Sucesso (`204 No Content`)**: Corpo da resposta vazio.

### Obter Perfil do Usuário Logado
-   **Endpoint**: `GET /auth/me`
-   **Descrição**: Retorna os dados do usuário atualmente autenticado.
-   **Autenticação**: Requerida.
-   **Resposta de Sucesso (`200 OK`)**:
    ```json
    {
      "id": "...",
      "name": "Nome do Usuário",
      "email": "email@exemplo.com",
      "createdAt": "..."
    }
    ```

### Listar todos os Usuários (para compartilhar)
-   **Endpoint**: `GET /auth/users`
-   **Descrição**: Retorna uma lista de usuários (sem o próprio usuário logado) para popular o dropdown de compartilhamento.
-   **Autenticação**: Requerida.
-   **Resposta de Sucesso (`200 OK`)**:
    ```json
    [
      { "id": "...", "name": "Outro Usuário 1" },
      { "id": "...", "name": "Outro Usuário 2" }
    ]
    ```

---
## 📝 3. Listas de Tarefas (`/lists`)

Endpoints para gerenciar as listas de tarefas (TaskLists).

### Listar Todas as Listas
-   **Endpoint**: `GET /lists`
-   **Descrição**: Retorna todas as listas que o usuário possui ou que foram compartilhadas com ele.
-   **Autenticação**: Requerida.
-   **Resposta de Sucesso (`200 OK`)**: Retorna um array de listas, incluindo suas tarefas e compartilhamentos.

### Criar Nova Lista
-   **Endpoint**: `POST /lists`
-   **Autenticação**: Requerida.
-   **Body (JSON)**:
    ```json
    {
      "title": "Compras da Semana"
    }
    ```
-   **Resposta de Sucesso (`201 Created`)**: Retorna o objeto da lista recém-criada.

### Atualizar Título da Lista
-   **Endpoint**: `PUT /lists/:id`
-   **Autenticação**: Requerida (usuário deve ser o dono).
-   **Body (JSON)**:
    ```json
    {
      "title": "Novo Título da Lista"
    }
    ```
-   **Resposta de Sucesso (`200 OK`)**: Retorna o objeto da lista atualizada.

### Deletar Lista
-   **Endpoint**: `DELETE /lists/:id`
-   **Autenticação**: Requerida (usuário deve ser o dono).
-   **Resposta de Sucesso (`204 No Content`)**: Corpo da resposta vazio.


---
## ✅ 4. Tarefas (`/tasks`)

Endpoints para gerenciar as tarefas (Tasks) dentro de uma lista.

### Listar Tarefas de uma Lista
-   **Endpoint**: `GET /lists/:listId/tasks`
-   **Autenticação**: Requerida.
-   **Resposta de Sucesso (`200 OK`)**: Retorna um array de tarefas da lista especificada.


### Criar Nova Tarefa em uma Lista
-   **Endpoint**: `POST /lists/:listId/tasks`
-   **Autenticação**: Requerida.
-   **Body (JSON)**:
    ```json
    {
      "title": "Comprar leite"
    }
    ```
-   **Resposta de Sucesso (`201 Created`)**: Retorna o objeto da tarefa recém-criada.

### Atualizar uma Tarefa
-   **Endpoint**: `PUT /tasks/:id`
-   **Autenticação**: Requerida.
-   **Body (JSON)**:
    ```json
    {
      "title": "Comprar leite integral"
    }
    ```
-   **Resposta de Sucesso (`200 OK`)**: Retorna o objeto da tarefa atualizada.

### Alternar Estado da Tarefa (completa/incompleta)
-   **Endpoint**: `PATCH /tasks/:id/toggle`
-   **Autenticação**: Requerida.
-   **Descrição**: Inverte o valor booleano do campo `completed` da tarefa.
-   **Resposta de Sucesso (`200 OK`)**: Retorna o objeto da tarefa atualizada com o novo estado.

### Deletar uma Tarefa
-   **Endpoint**: `DELETE /tasks/:id`
-   **Autenticação**: Requerida.
-   **Resposta de Sucesso (`204 No Content`)**: Corpo da resposta vazio.

---
## 🤝 5. Compartilhamento (`/share`)

Endpoints para gerenciar o acesso de outros usuários a uma lista.

### Compartilhar Lista com um Usuário
-   **Endpoint**: `POST /lists/:id/share`
-   **Autenticação**: Requerida (usuário deve ser o dono da lista).
-   **Body (JSON)**:
    ```json
    {
      "userId": "clx_id_do_outro_usuario"
    }
    ```
-   **Resposta de Sucesso (`201 Created`)**: Retorna o objeto do compartilhamento, incluindo os dados do usuário.
    ```json
    {
      "id": "...",
      "listId": "...",
      "userId": "...",
      "user": { "id": "...", "name": "..." }
    }
    ```

### Remover Acesso de um Usuário
-   **Endpoint**: `DELETE /lists/:id/share/:userId`
-   **Autenticação**: Requerida (usuário deve ser o dono da lista).
-   **Resposta de Sucesso (`204 No Content`)**: Corpo da resposta vazio.

---
## 💬 6. Comentários (`/comments`)

Endpoints para gerenciar comentários em uma tarefa.

### Listar Comentários de uma Tarefa
-   **Endpoint**: `GET /tasks/:taskId/comments`
-   **Autenticação**: Requerida.
-   **Resposta de Sucesso (`200 OK`)**: Retorna um array de comentários, incluindo os dados de quem comentou.

### Adicionar Comentário a uma Tarefa
-   **Endpoint**: `POST /tasks/:taskId/comments`
-   **Autenticação**: Requerida.
-   **Body (JSON)**:
    ```json
    {
      "content": "Não esquecer que é o desnatado."
    }
    ```
-   **Resposta de Sucesso (`201 Created`)**: Retorna o objeto do comentário recém-criado.
    ```json
    {
      "id": "...",
      "content": "Não esquecer que é o desnatado.",
      "taskId": "...",
      "user": { "id": "...", "name": "..." }
    }
    ```