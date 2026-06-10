import { PokeApiError } from "../models/CustomErrors.js";
import type { PokemonApiResponse, PokemonResumo } from "../models/Pokemon.js";

export class PokeApiService {
    private readonly baseUrl = "https://pokeapi.co/api/v2/pokemon";

    async buscarPokemon(nomeOuId: string): Promise<PokemonResumo | null> {
        const termo = nomeOuId.trim().toLowerCase();

        if (termo.length === 0) {
            return null;
        }

        try {
            const resposta = await fetch(`${this.baseUrl}/${termo}`);

            if (resposta.status === 404) {
                return null;
            }

            if (!resposta.ok) {
                throw new PokeApiError(`Erro HTTP ${resposta.status} ao consultar a PokeAPI.`);
            }

            const dados = (await resposta.json()) as PokemonApiResponse;

            return this.mapearParaResumo(dados);
        } catch (erro) {
            if (erro instanceof PokeApiError) {
                throw erro;
            }

            throw new PokeApiError("Nao foi possivel conectar a PokeAPI.");
        }
    }

    private mapearParaResumo(dados: PokemonApiResponse): PokemonResumo {
        return {
            id: dados.id,
            nome: dados.name,
            tipos: dados.types.map((item) => item.type.name),
            altura: dados.height,
            peso: dados.weight
        };
    }
}
