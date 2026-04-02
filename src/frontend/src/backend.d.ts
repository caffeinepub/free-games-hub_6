import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Game {
    id: GameId;
    title: string;
    description: string;
    platform: Platform;
    isFeatured: boolean;
    genre: string;
    isNew: boolean;
}
export type GameId = bigint;
export enum Platform {
    PC = "PC",
    Both = "Both",
    Mobile = "Mobile"
}
export interface backendInterface {
    addGame(game: Game): Promise<GameId>;
    getFeaturedGames(): Promise<Array<Game>>;
    getGame(gameId: GameId): Promise<Game>;
    listAllGames(): Promise<Array<Game>>;
    listGamesByGenre(genre: string): Promise<Array<Game>>;
    listGamesByPlatform(platform: Platform): Promise<Array<Game>>;
    searchGamesByTitle(keyword: string): Promise<Array<Game>>;
}
