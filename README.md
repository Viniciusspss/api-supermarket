# Supermarket Backend

Backend para supermercado online desenvolvido em Node.js.

## Funcionalidades

- Autenticação de usuários (registro e login com JWT)
- Gerenciamento de produtos
- Carrinho de compras

## Tecnologias

- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- JWT
- bcrypt
- Zod (validação)
- Docker

## Instalação

1. Clone o repositório
2. Instale as dependências: `npm install`
3. Copie `.env.example` para `.env` e configure as variáveis
4. Suba o banco de dados: `docker-compose up -d`
5. Execute as migrações: `npm run migrate`
6. Gere o cliente Prisma: `npm run generate`
7. Rode o servidor: `npm run dev`

## Scripts

- `npm start`: Inicia o servidor em produção
- `npm run dev`: Inicia o servidor em modo desenvolvimento
- `npm run migrate`: Executa migrações do Prisma
- `npm run generate`: Gera o cliente Prisma
- `npm run studio`: Abre o Prisma Studio

## Rotas

### Autenticação

- `POST /auth/register`: Registrar usuário
- `POST /auth/login`: Login

### Produtos

- `GET /products`: Listar produtos
- `POST /products`: Criar produto (autenticado)

### Carrinho

- `GET /cart`: Listar itens do carrinho (autenticado)
- `POST /cart`: Adicionar item ao carrinho (autenticado)
- `DELETE /cart/:productId`: Remover item do carrinho (autenticado)

## Exemplo de Request/Response

### Registro
```json
POST /auth/register
{
  "email": "user@example.com",
  "password": "password123"
}
Response: 201
{
  "id": 1,
  "email": "user@example.com"
}
```

### Login
```json
POST /auth/login
{
  "email": "user@example.com",
  "password": "password123"
}
Response: 200
{
  "token": "jwt_token_here"
}
```

### Listar Produtos
```json
GET /products
Response: 200
[
  {
    "id": 1,
    "name": "Produto 1",
    "price": 10.99,
    "description": "Descrição do produto"
  }
]
```

### Adicionar ao Carrinho
```json
POST /cart
Authorization: Bearer jwt_token
{
  "productId": 1,
  "quantity": 2
}
Response: 201
{
  "id": 1,
  "userId": 1,
  "productId": 1,
  "quantity": 2
}
```