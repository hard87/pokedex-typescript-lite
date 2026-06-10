# Pokedex TypeScript Lite

## Sobre o projeto

Aplicacao back-end executada via terminal com Node.js e TypeScript. O projeto consulta a PokeAPI, transforma a resposta em um objeto simples e salva alguns Pokemon em um catalogo local no arquivo `pc_box.json`.

## Objetivo

Praticar TypeScript, classes, interfaces, arrays, metodos de array, JSON, `fetch`, `async/await`, tratamento de erros, GitFlow e Kanban.

## Tecnologias utilizadas

- Node.js
- TypeScript
- TSX
- Fetch nativo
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

## Exemplos de execucao

Busca valida:

```txt
[OK] Pokemon encontrado: pikachu
#25 - pikachu | Tipos: electric | Altura: 4 | Peso: 60
```

Busca invalida:

```txt
[ERRO] Pokemon nao encontrado: pokemon-inexistente
```

Duplicidade:

```txt
[AVISO] pikachu ja esta no catalogo.
```

Remocao:

```txt
[OK] Pokemon removido do catalogo: pikachu
```

## Conceitos aplicados

- `PokemonResumo`: interface do objeto usado dentro do sistema.
- `PokemonApiResponse`: interface com os campos usados da PokeAPI.
- `PokeApiService`: busca dados externos com `fetch`.
- `BoxService`: le e grava o arquivo `pc_box.json`.
- `CatalogoPokemon`: classe com array privado e regras do catalogo.
- `TerminalController`: mostra mensagens no terminal.

## Metodos de array usados

- `map`: transforma os tipos da PokeAPI em lista de strings.
- `some`: verifica se o Pokemon ja existe no catalogo.
- `find`: busca Pokemon pelo ID.
- `filter`: remove Pokemon pelo ID.
- `forEach`: lista os Pokemon no terminal.

## Kanban

Link do Kanban: COLE_AQUI_O_LINK

Colunas sugeridas:

- Backlog
- A Fazer
- Em Andamento
- Concluido

## Branches utilizadas

- `main`
- `develop`
- `feat/pokedex`
- `docs/readme`

## Links

- Repositorio GitHub: COLE_AQUI_O_LINK
- Kanban: COLE_AQUI_O_LINK
