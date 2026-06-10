import { readFile, writeFile } from "node:fs/promises";
import { LocalBoxError } from "../models/CustomErrors.js";
import type { PokemonResumo } from "../models/Pokemon.js";

export class BoxService {
    constructor(private readonly caminhoArquivo = "pc_box.json") {}

    async carregar(): Promise<PokemonResumo[]> {
        try {
            const conteudo = await readFile(this.caminhoArquivo, "utf-8");

            if (conteudo.trim().length === 0) {
                return [];
            }

            const dados = JSON.parse(conteudo) as unknown;

            if (!Array.isArray(dados)) {
                throw new LocalBoxError("O arquivo pc_box.json precisa conter um array.");
            }

            return dados as PokemonResumo[];
        } catch (erro) {
            const erroDoNode = erro as NodeJS.ErrnoException;

            if (erroDoNode.code === "ENOENT") {
                await this.salvar([]);
                return [];
            }

            if (erro instanceof LocalBoxError) {
                throw erro;
            }

            throw new LocalBoxError("Nao foi possivel carregar o pc_box.json.");
        }
    }

    async salvar(pokemons: PokemonResumo[]): Promise<void> {
        const conteudo = JSON.stringify(pokemons, null, 2);
        await writeFile(this.caminhoArquivo, conteudo, "utf-8");
    }
}
