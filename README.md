# ⚖️ Sistema de Processos Judiciais

Sistema fullstack para cadastro e gerenciamento de processos judiciais.

---

## 🚀 Tecnologias Utilizadas

### Frontend

- React (Vite)
- JavaScript
- CSS

### Backend

- PHP 8.4
- Laravel

### Banco de Dados

- MySQL 8

### Docker

- Docker
- Docker Compose

---

## 📋 Funcionalidades

### Processos

- Criar processo
- Listar processos
- Editar processo
- Excluir processo

### Andamentos

- Adicionar andamento ao processo
- Editar andamento
- Excluir andamento
- Exclusão automática ao remover processo (cascade)

---

## 📌 Regras de Negócio

 1) Ao cadastrar um processo:

  - Se a UF for **MG** →
    *"Processo de MG criado com sucesso"*
  - Caso contrário →
     *"Processo fora de MG criado com sucesso"*

2) Cada processo pode possuir **vários andamentos**

3) Os andamentos:

  - Devem estar vinculados a um processo
  - São excluídos automaticamente ao excluir o processo

---

## 🧱 Estrutura do Projeto

```
TWT-sistema-processos
├── backend   # API Laravel
├── frontend  # Aplicação React
└── docker-compose.yml
```

---

## ⚙️ Como Rodar o Projeto

### Pré-requisitos

* Docker instalado
* Docker Compose instalado

---

### 1. Clonar o repositório

```bash
git clone https://github.com/Dvzeira/TWT-sistema-processos.git
cd TWT-sistema-processos
```

---

### 2. Configurar ambiente

Criar o arquivo `.env` do backend:

```bash
cp backend/.env.example backend/.env
```

> No Windows (PowerShell):

```bash
copy backend\.env.example backend\.env
```

---

### 3. Subir os containers

```bash
docker compose up -d --build
```

---

## 🌐 Acessos

* Frontend: http://localhost:5173
* Backend: http://localhost:8000

---

## 🧠 Observações

- O projeto foi containerizado para facilitar a execução com **um único comando**
- Não é necessário instalar PHP, Node ou MySQL localmente
- O banco de dados é criado automaticamente via Docker
- As migrations são executadas automaticamente na inicialização

---

## 👨‍💻 Autor

Davi Andrade da Silva - Desenvolvedor Full Stack
