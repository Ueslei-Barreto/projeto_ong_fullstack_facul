# 🚀 Guia: Subindo o Projeto no GitHub

## Passo 1 — Instalar o Node.js
Acesse https://nodejs.org e baixe a versão LTS (recomendada).
Verifique a instalação:
  node --version
  npm --version

## Passo 2 — Criar repositório no GitHub
1. Acesse https://github.com
2. Clique em "New repository"
3. Nome sugerido: ong-pets
4. Deixe como Public (ou Private)
5. NÃO marque "Add a README" (já temos um)
6. Clique em "Create repository"
7. Copie a URL do repositório (ex: https://github.com/SEU_USUARIO/ong-pets.git)

## Passo 3 — Inicializar o Git localmente
Dentro da pasta do projeto (ong-pets/):

  git init
  git add .
  git commit -m "feat: projeto inicial - catálogo de adoção de pets"

## Passo 4 — Conectar ao GitHub e enviar

  git remote add origin https://github.com/SEU_USUARIO/ong-pets.git
  git branch -M main
  git push -u origin main

## Passo 5 — Verificar
Acesse seu repositório no GitHub e confirme que todos os arquivos foram enviados.
O arquivo .env NÃO deve aparecer (está no .gitignore) ✅

---

## Comandos Git do dia a dia

Salvar alterações:
  git add .
  git commit -m "descrição do que foi alterado"
  git push

Baixar atualizações (quando trabalhar em equipe):
  git pull

Ver status dos arquivos:
  git status

Ver histórico de commits:
  git log --oneline

---

## Boas práticas de commit (para o projeto)

Use mensagens descritivas:
  git commit -m "feat: adicionar filtro por raça"
  git commit -m "fix: corrigir erro no login"
  git commit -m "docs: atualizar README"
  git commit -m "style: ajustar layout mobile"
