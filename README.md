# Pokedex TypeScript Lite

## Sobre o projeto

Aplicacao back-end executada via terminal com Node.js e TypeScript. O projeto consulta a PokeAPI, transforma a resposta em um objeto simples e salva alguns Pokemon em um catalogo local no arquivo `pc_box.json`.

## Objetivo

Praticar TypeScript, classes, interfaces, arrays, metodos de array, JSON, `fetch`, `async/await`, tratamento de erros, GitFlow e Kanban.

## Tecnologias utilizadas

- Node.js
- TypeScript
- PokeAPI
- Git e GitHub

## Como instalar

```bash
npm install
```

## Como executar

Desenvolvimento:

```bash
npm run dev
```

Compilar:

```bash
npm run build
```

Executar compilado:

```bash
npm run start
```

## Estrutura do projeto

```txt
src/
├── controllers/
│   └── TerminalController.ts
├── models/
│   ├── CatalogoPokemon.ts
│   ├── CustomErrors.ts
│   └── Pokemon.ts
├── services/
│   ├── BoxService.ts
│   └── PokeApiService.ts
├── utils/
│   └── textFormatters.ts
└── main.ts
```

## Funcionalidades

- Buscar Pokemon por nome ou ID.
- Tratar Pokemon inexistente.
- Mapear resposta da PokeAPI para um objeto resumido.
- Adicionar Pokemon ao catalogo.
- Impedir duplicidade pelo ID.
- Listar catalogo.
- Remover Pokemon por ID.
- Salvar dados em `pc_box.json`.
