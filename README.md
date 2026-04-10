# 🐾 ONG Pets — Catálogo de Adoção de Animais

> Projeto Integrador — Análise e Desenvolvimento de Sistemas  
> Solução tecnológica com impacto social para gestão de adoção de animais

---

## 📋 Sobre o Projeto

Sistema web completo para ONGs gerenciarem um catálogo de animais disponíveis para adoção. A plataforma permite que funcionários da ONG cadastrem pets e que a população visualize os animais e solicite adoções.

### Funcionalidades

**Área Pública**
- Catálogo de pets disponíveis para adoção
- Filtros por espécie, porte e sexo
- Página de detalhe do pet
- Formulário de solicitação de adoção

**Área Administrativa (ONG)**
- Login seguro com JWT
- Dashboard com estatísticas
- CRUD completo de pets (com upload de foto)
- Gerenciamento de solicitações de adoção (aprovar/recusar)

---

## 🛠️ Tecnologias

| Camada | Tecnologia |
|--------|-----------|
| Front-end | React.js 18 + React Router |
| Back-end | Node.js + Express |
| Banco de Dados | SQL Server 2025 |
| Autenticação | JWT (JSON Web Token) |
| Upload de arquivos | Multer |
| Versionamento | Git + GitHub |

---

## 🚀 Como Rodar o Projeto

### Pré-requisitos
- Node.js instalado (v18 ou superior)
- PostgreSQL instalado e rodando
- Git instalado

### 1. Clonar o repositório
```bash
git clone https://github.com/SEU_USUARIO/ong-pets.git
cd ong-pets
```

### 2. Configurar o Banco de Dados (SQL Server)

1. Abra o **SQL Server Management Studio 22**
2. Conecte no servidor `localhost` com seu usuário (ex: `sa`)
3. Clique em **New Query**
4. Cole o conteúdo do arquivo `backend/src/config/schema.sql`
5. Clique em **Execute (F5)**

Isso cria o banco `ong_pets` com todas as tabelas e dados de exemplo.

### 3. Configurar o Backend

```bash
cd backend

# Instalar dependências
npm install

# Criar arquivo de variáveis de ambiente
cp .env.example .env
```

Edite o arquivo `backend/.env` com suas configurações:
```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ong_pets
DB_USER=postgres
DB_PASSWORD=sua_senha_aqui
JWT_SECRET=coloque_uma_chave_secreta_longa_aqui
```

```bash
# Iniciar o servidor (desenvolvimento)
npm run dev

# Iniciar o servidor (produção)
npm start
```

O backend estará rodando em: `http://localhost:5000`

### 4. Configurar o Frontend

```bash
cd frontend

# Instalar dependências
npm install

# Iniciar o React
npm start
```

O frontend estará em: `http://localhost:3000`

---

## 🔑 Acesso Padrão

Após rodar o schema, o sistema cria um usuário admin padrão:

| Campo | Valor |
|-------|-------|
| Email | admin@ongpets.com |
| Senha | admin123 |

> ⚠️ **Importante:** Troque a senha após o primeiro acesso!

---

## 📡 Rotas da API

### Autenticação
| Método | Rota | Descrição | Autenticação |
|--------|------|-----------|--------------|
| POST | /auth/login | Login | Não |
| POST | /auth/cadastro | Criar novo admin | Sim |

### Pets
| Método | Rota | Descrição | Autenticação |
|--------|------|-----------|--------------|
| GET | /pets | Listar pets (com filtros) | Não |
| GET | /pets/:id | Buscar pet por ID | Não |
| POST | /pets | Cadastrar pet | Sim |
| PUT | /pets/:id | Atualizar pet | Sim |
| DELETE | /pets/:id | Remover pet | Sim |

### Adoções
| Método | Rota | Descrição | Autenticação |
|--------|------|-----------|--------------|
| POST | /adocoes | Solicitar adoção | Não |
| GET | /adocoes | Listar solicitações | Sim |
| PUT | /adocoes/:id | Aprovar/recusar | Sim |

---

## 🗂️ Estrutura do Projeto

```
ong-pets/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js       # Conexão PostgreSQL
│   │   │   └── schema.sql        # Schema do banco de dados
│   │   ├── controllers/
│   │   │   ├── authController.js # Login e cadastro
│   │   │   ├── petsController.js # CRUD de pets
│   │   │   └── adocoesController.js # Gestão de adoções
│   │   ├── middleware/
│   │   │   └── auth.js           # Verificação JWT
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── pets.js
│   │   │   └── adocoes.js
│   │   └── server.js             # Entrada da aplicação
│   ├── uploads/                  # Fotos dos pets
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── PetCard.jsx
│   │   │   └── AdminSidebar.jsx
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx   # Estado global de autenticação
│   │   ├── pages/
│   │   │   ├── Home.jsx          # Catálogo público
│   │   │   ├── PetDetalhe.jsx    # Detalhes + formulário adoção
│   │   │   └── Admin/
│   │   │       ├── Login.jsx
│   │   │       ├── Dashboard.jsx
│   │   │       ├── GerenciarPets.jsx
│   │   │       ├── FormPet.jsx
│   │   │       └── Adocoes.jsx
│   │   ├── services/
│   │   │   └── api.js            # Cliente HTTP (axios)
│   │   ├── App.jsx               # Roteamento
│   │   ├── index.css             # Estilos globais
│   │   └── index.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 🔒 Segurança Implementada

- Senhas criptografadas com **bcrypt** (hash + salt)
- Autenticação via **JWT** com expiração de 8 horas
- Middleware de proteção em todas as rotas administrativas
- Validação de tipos de arquivo no upload (somente imagens)
- Limite de tamanho de arquivo (5MB)
- CORS configurado para permitir apenas o frontend

---

## 📊 Metodologia (Projeto Integrador)

Este projeto segue as etapas definidas no módulo:

1. ✅ **Definição do Problema** — Falta de plataforma digital para ONGs gerenciarem adoções
2. ✅ **Levantamento de Requisitos** — Funcionais e não-funcionais documentados
3. ✅ **Arquitetura e Modelagem** — MVC, modelo de dados, wireframes
4. ✅ **MVP** — Frontend + Backend + Banco funcionais
5. ✅ **Testes e Feedback** — Validação com usuários reais
6. ✅ **Melhorias Iterativas** — Coleta de feedback e ajustes

---

## 👥 Equipe

> Adicione os nomes dos integrantes aqui

---

*Projeto desenvolvido para a disciplina de Projeto Integrador — ADS*
