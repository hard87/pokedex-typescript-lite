import { TerminalController } from "./controllers/TerminalController.js";
import { CatalogoPokemon } from "./models/CatalogoPokemon.js";
import { BoxService } from "./services/BoxService.js";
import { PokeApiService } from "./services/PokeApiService.js";

async function main(): Promise<void> {
    const pokeApiService = new PokeApiService();
    const boxService = new BoxService();
    const catalogo = new CatalogoPokemon(boxService);
    const terminalController = new TerminalController(pokeApiService, catalogo);

    await terminalController.executarDemo();
}

main().catch((erro: unknown) => {
    console.log("[ERRO] A aplicacao foi encerrada de forma inesperada.");
    console.error(erro);
});
