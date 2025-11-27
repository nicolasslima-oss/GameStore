🎮 Game Store CRUD (MVC Architecture)

📋 Sobre o Projeto

Este projeto é uma aplicação web completa (Full Stack) para gerenciamento de um inventário de loja de jogos. Ele implementa as operações fundamentais de CRUD (Create, Read, Update, Delete) permitindo cadastrar, listar, editar e excluir jogos de um banco de dados MySQL.

A arquitetura do projeto segue o padrão MVC (Model-View-Controller) adaptado para uma API RESTful moderna, garantindo separação de responsabilidades e código limpo.

✨ Funcionalidades Principais

Cadastro de Jogos: Adicione novos títulos com informações detalhadas (Preço, Plataforma, Ano, Capa).

Listagem Dinâmica: Visualização em grade com filtros por plataforma e ordenação por preço/ano.

Edição em Tempo Real: Atualize informações de qualquer jogo via modal interativo.

Exclusão Segura: Remova itens do inventário com confirmação.

Dashboard: Estatísticas em tempo real sobre o total de jogos cadastrados.

Upload de Capas: Suporte para URLs de imagens e imagens em Base64 (Heavy Payload Support).

🏗️ Arquitetura (Padrão MVC)

O projeto está estruturado para separar a lógica de negócios da interface do usuário.

graph TD
    User((Usuário)) -->|Interage| View[Front-End (HTML/JS)]
    View -->|Requisita JSON| Controller[API Controller (Server.js)]
    Controller -->|Manipula Dados| Model[Prisma Client (Model)]
    Model -->|Consulta/Persiste| DB[(Banco de Dados MySQL)]
    DB -->|Retorna Dados| Model
    Model -->|Dados Processados| Controller
    Controller -->|JSON Response| View


Estrutura de Pastas

/loja_de_jogos
│
├── 📂 prisma/              # MODEL (Camada de Dados)
│   ├── schema.prisma       # Definição das tabelas e tipos
│   └── seed.js             # Script para popular o banco inicialmente
│
├── 📜 server.js            # CONTROLLER (Lógica de Servidor)
│   ├── Configuração do Express
│   ├── Rotas da API (GET, POST, PUT, DELETE)
│   └── Integração com o Prisma Client
│
├── 📂 public/              # VIEW (Camada de Apresentação)
│   ├── index.html          # Estrutura da página
│   ├── styles.css          # Estilização (Glassmorphism & Dark Mode)
│   └── script.js           # Lógica do Front-end (Consumo da API)
│
├── .env                    # Variáveis de Ambiente (Conexão MySQL)
└── package.json            # Dependências do Projeto


🚀 Tecnologias Utilizadas

Back-end (Controller & Model)

Node.js: Ambiente de execução JavaScript.

Express: Framework para criação da API REST.

Prisma ORM: Ferramenta moderna para interação com o banco de dados.

MySQL: Sistema gerenciador de banco de dados relacional.

Cors: Middleware para habilitar requisições entre diferentes origens.

Front-end (View)

HTML5 & CSS3: Estrutura semântica e estilização moderna.

JavaScript (Vanilla): Lógica de interação com o DOM e Fetch API.

FontAwesome: Ícones vetoriais.

Google Fonts: Tipografia (Outfit).

⚙️ Como Rodar o Projeto

Pré-requisitos

Node.js instalado.

MySQL rodando (via XAMPP, Workbench ou Docker).

Passo a Passo

Clone o repositório:

git clone [https://github.com/SEU-USUARIO/game-store-crud.git](https://github.com/SEU-USUARIO/game-store-crud.git)
cd game-store-crud


Instale as dependências:

npm install


Configure o Banco de Dados:

Verifique se o seu MySQL está rodando na porta 3306.

O Prisma irá criar o banco loja_de_jogos automaticamente.

Edite o arquivo prisma/schema.prisma se sua senha do MySQL não for vazia.

Execute as Migrações e o Seed:

# Cria as tabelas no MySQL
npx prisma db push

# Popula o banco com 10 jogos iniciais
node prisma/seed.js


Inicie o Servidor:

npm run start


O terminal deve exibir: ✅ Servidor rodando em http://localhost:3000

Acesse a Aplicação:

Abra o arquivo index.html no seu navegador (ou use a extensão "Live Server" do VS Code).


🤝 Contribuição

Sinta-se à vontade para fazer um fork deste projeto e enviar pull requests. Toda contribuição é bem-vinda!

Desenvolvido com 💜 por Nicolas Souza de Lima
