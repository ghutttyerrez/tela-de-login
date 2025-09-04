# Tela de Login - Aplicação Full-Stack

Este é um projeto de aplicação web full-stack que implementa um sistema de autenticação de usuários. A aplicação é composta por um backend RESTful construído com Node.js e Express, um frontend modular em JavaScript puro e um banco de dados SQLite gerenciado com migrations.

## ✨ Features

- **Backend RESTful API**:
  - Registro de novos usuários com hash de senha (bcrypt).
  - Login de usuários com geração de token JWT (JSON Web Token).
  - Validação de dados de entrada (request validation).
  - Estrutura de serviços para lógica de negócio.
- **Frontend Moderno**:
  - Interface de usuário reativa construída com componentes em JavaScript puro (ES6 Modules).
  - Validação de formulário no lado do cliente.
  - Comunicação assíncrona com o backend.
  - Feedback visual para o usuário (mensagens de erro e sucesso).
- **Banco de Dados Versionado**:
  - Uso de SQLite, um banco de dados leve e baseado em arquivo.
  - Gerenciamento de esquema do banco com **Migrations**, permitindo a evolução e replicação da estrutura de forma consistente.
  - Uso de **Seeds** para popular o banco de dados com dados iniciais.
- **Suíte de Testes Completa**:
  - Testes unitários para a lógica de negócio.
  - Testes de integração para os endpoints da API.
  - Geração de relatórios de cobertura de testes.

## 🛠️ Tecnologias Utilizadas

- **Backend**:
  - [Node.js](https://nodejs.org/)
  - [Express.js](https://expressjs.com/)
  - [Sequelize](https://sequelize.org/) (ou outro ORM como Knex.js)
  - [JWT (JSON Web Token)](https://jwt.io/) para autenticação
  - [Bcrypt](https://www.npmjs.com/package/bcrypt) para hash de senhas
- **Frontend**:
  - HTML5
  - CSS3
  - JavaScript (ES6+)
- **Banco de Dados**:
  - [SQLite](https://www.sqlite.org/index.html)
- **Testes**:
  - [Jest](https://jestjs.io/)
  - [Supertest](https://www.npmjs.com/package/supertest) (para testes de API)

## 🚀 Instalação e Setup

Siga os passos abaixo para configurar e rodar o projeto em seu ambiente local.

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 18.x ou superior)
- [NPM](https://www.npmjs.com/) (geralmente instalado com o Node.js)

### Passos

1.  **Clone o repositório:**

    ```bash
    git clone <URL_DO_SEU_REPOSITORIO>
    cd tela-de-login
    ```

2.  **Instale as dependências do projeto:**

    ```bash
    npm install
    ```

3.  **Configure as variáveis de ambiente:**
    Copie o arquivo de exemplo `.env.example` para um novo arquivo chamado `.env`.

    ```bash
    cp .env.example .env
    ```

    Em seguida, abra o arquivo `.env` e ajuste as variáveis conforme necessário (como `PORT`, `JWT_SECRET`, etc.).

4.  **Configure o Banco de Dados:**
    Rode as migrations para criar as tabelas e os seeds para popular o banco com dados iniciais.
    _(Nota: os scripts abaixo são convenções comuns. Verifique seu `package.json` para os nomes exatos dos scripts)_.

    ```bash
    # Roda as migrations para criar a estrutura do banco
    npm run db:migrate

    # (Opcional) Roda os seeds para popular o banco
    npm run db:seed
    ```

## ▶️ Rodando a Aplicação

Com tudo configurado, você pode iniciar o servidor de desenvolvimento.

```bash
npm start
```

O servidor backend estará rodando em `http://localhost:PORT` (a porta definida no seu arquivo `.env`, por padrão `3000`).

Para acessar o frontend, abra o arquivo `frontend/index.html` em seu navegador.

## 🧪 Rodando os Testes

Para executar a suíte de testes e garantir que tudo está funcionando como esperado:

```bash
npm test
```

Para gerar um relatório de cobertura de testes, execute:

```bash
npm run test:coverage
```

O relatório será gerado na pasta `coverage/`.

## API Endpoints

A API de autenticação expõe os seguintes endpoints:

- `POST /api/auth/register`

  - Registra um novo usuário.
  - **Body**: `{ "name": "Seu Nome", "email": "email@exemplo.com", "password": "senhaforte" }`

- `POST /api/auth/login`
  - Autentica um usuário existente.
  - **Body**: `{ "email": "email@exemplo.com", "password": "senhaforte" }`
  - **Resposta de Sucesso**: `{ "token": "SEU_JWT_TOKEN" }`

## 📁 Estrutura do Projeto

```
/
├── backend/          # Código-fonte da API (Node.js/Express)
├── database/         # Migrations, seeds e o arquivo do banco de dados
├── frontend/         # Código-fonte da interface do usuário (HTML, CSS, JS)
├── tests/            # Suíte de testes (unitários e de integração)
├── .env              # Arquivo de variáveis de ambiente (local)
├── .env.example      # Exemplo de variáveis de ambiente
├── server.js         # Ponto de entrada da aplicação
└── package.json      # Dependências e scripts do projeto
```

## 📄 Licença

Distribuído sob a licença MIT. Veja `LICENSE` para mais informações.
