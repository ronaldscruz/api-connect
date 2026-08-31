# API Connect

API REST para gerenciamento de usuários de uma plataforma MVP. O serviço permite cadastrar, consultar, atualizar e remover usuários por meio de endpoints HTTP e respostas padronizadas em JSON.

Este é um projeto acadêmico desenvolvido para a disciplina de Back-end, com o objetivo de aplicar conceitos de Node.js, Express, arquitetura REST, validação de dados, códigos de status HTTP e separação de responsabilidades.

## Tecnologias utilizadas

- Node.js
- Express
- Nodemon
- JavaScript
- Git

## Funcionalidades

- Cadastro de usuários
- Listagem de todos os usuários
- Busca de usuário por ID
- Atualização completa ou parcial
- Remoção de usuários
- Validação de nome, e-mail e idade
- Tratamento padronizado de erros em JSON

## Persistência

Os dados são armazenados em um array em memória. Isso significa que as alterações permanecem disponíveis durante a execução do servidor, mas os dados voltam ao estado inicial quando a aplicação é reiniciada.

## Requisitos

- Node.js 18 ou superior
- npm

## Execução local

Clone o repositório e acesse a pasta do projeto:

```bash
git clone https://github.com/ronaldscruz/api-connect.git
cd api-connect
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor em modo de desenvolvimento:

```bash
npm run dev
```

Para executar sem o reinício automático do Nodemon:

```bash
npm start
```

O servidor ficará disponível em `http://localhost:3000`.

## Endpoints

| Método | Endpoint | Finalidade | Status de sucesso |
| --- | --- | --- | --- |
| GET | `/api/users` | Listar todos os usuários | 200 |
| GET | `/api/users/:id` | Buscar um usuário por ID | 200 |
| POST | `/api/users` | Cadastrar um usuário | 201 |
| PUT | `/api/users/:id` | Substituir os dados de um usuário | 200 |
| PATCH | `/api/users/:id` | Atualizar parte dos dados de um usuário | 200 |
| DELETE | `/api/users/:id` | Remover um usuário | 200 |

## Exemplos de requisições

### Listar usuários

```http
GET /api/users
```

### Buscar usuário por ID

```http
GET /api/users/1
```

### Cadastrar usuário

```http
POST /api/users
Content-Type: application/json
```

```json
{
  "name": "Carla Lima",
  "email": "carla.lima@email.com",
  "age": 27
}
```

Os campos `name` e `email` são obrigatórios. O campo `age` é opcional.

### Atualizar todos os dados

```http
PUT /api/users/1
Content-Type: application/json
```

```json
{
  "name": "Carla Mendes",
  "email": "carla.mendes@email.com",
  "age": 28
}
```

### Atualizar parcialmente

```http
PATCH /api/users/1
Content-Type: application/json
```

```json
{
  "age": 29
}
```

### Remover usuário

```http
DELETE /api/users/1
```

## Formato das respostas

Uma operação bem-sucedida retorna os dados no envelope `data`:

```json
{
  "data": {
    "id": 1,
    "name": "Carla Lima",
    "email": "carla.lima@email.com",
    "age": 27
  }
}
```

Uma operação inválida retorna informações no envelope `error`:

```json
{
  "error": {
    "message": "Dados inválidos.",
    "details": [
      "O campo email é obrigatório."
    ]
  }
}
```

## Códigos de status

- `200 OK`: consulta, atualização ou remoção realizada
- `201 Created`: usuário cadastrado
- `400 Bad Request`: ID, corpo JSON ou dados inválidos
- `404 Not Found`: usuário ou rota não encontrado
- `409 Conflict`: e-mail já cadastrado
- `500 Internal Server Error`: erro inesperado no servidor

## Estrutura principal

```text
src/
├── controllers/
│   └── userController.js
├── data/
│   └── userStore.js
├── routes/
│   └── userRoutes.js
├── utils/
│   └── validateUser.js
└── server.js
```

