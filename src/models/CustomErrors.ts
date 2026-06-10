export class PokeApiError extends Error {
    constructor(mensagem: string){
        super(mensagem);
        this.name = "PokeApiError";
    }
}

export class LocalBoxError extends Error {
    constructor(mensagem: string) {
        super(mensagem);
        this.name = "LocalBoxError";
    }
}