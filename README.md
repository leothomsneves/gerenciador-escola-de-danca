# Gerenciador — Escola de Dança

Sistema criado para gerenciamento de cadastros de uma escola de dança, podendo cadastrar alunos, professores, modalidades, turmas, planos e funcionários.

## Status do projeto

Estado atual: Em desenvolvimento, a V1 do projeto cobrirá o CRUD completo das entidades citadas acima, os dados no primeiro momento são salvos no `localStorage` do navegador. Na V2, serão implementados frequência, pagamentos, banco de dados real e login.

## O que já funciona

- Entidade modalidade, com suas respectivas funções de criação, edição e inativação

## O que está planejado

- Alunos
- Funcionários
- Professores
- Turmas
- Planos
- Matrículas

## Tecnologias

- HTML
- CSS
- JavaScript
- Sass

## Como rodar localmente

1. Pré-requisito: Node.js instalado
2. Clonar o repositório
3. Entrar na pasta do projeto
4. Instalar as dependências
5. Gerar o CSS final a partir do Sass
6. Abrir com um servidor local

```bash
git clone https://github.com/leothomsneves/gerenciador-escola-de-danca.git

cd gerenciador-escola-de-danca

npm install

npm run build:css

npx live-server
```

## Estrutura do projeto

```text
.
├── css/
│   └── style.css        ← Estilização do projeto
├── js/
│   ├── main.js        ← Arquivo principal para rodar as funções
│   ├── modalities.js        ← Arquivo contendo as funções da entidade Modalidade
│   └── storage.js        ← Arquivo responsável pelo salvamento e leitura das listas de entidades
├── scss/        ← Pasta onde ficam os arquivos do Sass
├── index.html        ← Tela principal que o usuário interage
└── package.json        ← Dependências do projeto
```
