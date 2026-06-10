import { PokeApiError } from "../models/CustomErrors.js";
import type { CatalogoPokemon } from "../models/CatalogoPokemon.js";
import type { PokeApiService } from "../services/PokeApiService.js";
import { formatarPokemon } from "../utils/textFormatters.js";

export class TerminalController {
    constructor(
        private readonly pokeApiService: PokeApiService,
        private readonly catalogo: CatalogoPokemon
    ) {}

    async executarDemo(): Promise<void> {
        await this.catalogo.carregar();

        console.log("=== Pokedex TypeScript Lite ===");

        await this.buscarEAdicionar("pikachu");
        await this.buscarEAdicionar("charizard");
        await this.buscarEAdicionar("mewtwo");
        await this.buscarEAdicionar("eevee");
        await this.buscarEAdicionar("greninja");
        await this.buscarEAdicionar("japones");
        await this.buscarEAdicionar("mew");
        await this.buscarEAdicionar("spinda");
        await this.buscarEAdicionar("pokemon-inexistente");

        this.listarCatalogo();
        await this.removerPokemon(25);
        this.listarCatalogo();
    }

    private async buscarEAdicionar(nomeOuId: string): Promise<void> {
        try {
            const pokemon = await this.pokeApiService.buscarPokemon(nomeOuId);

            if (pokemon === null) {
                console.log(`[ERRO] Pokemon nao encontrado: ${nomeOuId}`);
                return;
            }

            console.log(`[OK] Pokemon encontrado: ${pokemon.nome}`);
            console.log(formatarPokemon(pokemon));

            const adicionou = await this.catalogo.adicionar(pokemon);

            if (!adicionou) {
                console.log(`[AVISO] ${pokemon.nome} ja esta no catalogo.`);
                return;
            }

            console.log(`[OK] ${pokemon.nome} adicionado ao catalogo.`);
        } catch (erro) {
            if (erro instanceof PokeApiError) {
                console.log(`[ERRO] ${erro.message}`);
                return;
            }

            console.log("[ERRO] Erro inesperado.");
        }
    }

    private listarCatalogo(): void {
        const pokemons = this.catalogo.listar();

        if (pokemons.length === 0) {
            console.log("[AVISO] Catalogo vazio.");
            return;
        }

        console.log("Catalogo atual:");
        pokemons.forEach((pokemon) => console.log(formatarPokemon(pokemon)));
    }

    private async removerPokemon(id: number): Promise<void> {
        const pokemonEncontrado = this.catalogo.buscarPorId(id);
        const removeu = await this.catalogo.remover(id);

        if (!removeu) {
            console.log("[AVISO] Nenhum Pokemon encontrado com esse ID.");
            return;
        }

        console.log(`[OK] Pokemon removido do catalogo: ${pokemonEncontrado?.nome ?? id}`);
    }
}
