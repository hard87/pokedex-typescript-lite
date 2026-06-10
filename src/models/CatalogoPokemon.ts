import type { BoxService } from "../services/BoxService.js";
import type { PokemonResumo } from "./Pokemon.js";

export class CatalogoPokemon {
    private pokemons: PokemonResumo[] = [];

    constructor(private readonly boxService: BoxService) {}

    async carregar(): Promise<void> {
        this.pokemons = await this.boxService.carregar();
    }

    async adicionar(pokemon: PokemonResumo): Promise<boolean> {
        const jaExiste = this.pokemons.some((item) => item.id === pokemon.id);

        if (jaExiste) {
            return false;
        }

        this.pokemons.push(pokemon);
        await this.boxService.salvar(this.pokemons);
        return true;
    }

    listar(): PokemonResumo[] {
        return [...this.pokemons];
    }

    buscarPorId(id: number): PokemonResumo | undefined {
        return this.pokemons.find((pokemon) => pokemon.id === id);
    }

    async remover(id: number): Promise<boolean> {
        const existe = this.pokemons.some((pokemon) => pokemon.id === id);

        if (!existe) {
            return false;
        }

        this.pokemons = this.pokemons.filter((pokemon) => pokemon.id !== id);
        await this.boxService.salvar(this.pokemons);
        return true;
    }
}
