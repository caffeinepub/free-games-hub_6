import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Game } from "../backend";
import type { Platform } from "../backend";
import { useActor } from "./useActor";

export function useListAllGames() {
  const { actor, isFetching } = useActor();
  return useQuery<Game[]>({
    queryKey: ["games", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAllGames();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useFeaturedGames() {
  const { actor, isFetching } = useActor();
  return useQuery<Game[]>({
    queryKey: ["games", "featured"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFeaturedGames();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useSearchGames(keyword: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Game[]>({
    queryKey: ["games", "search", keyword],
    queryFn: async () => {
      if (!actor || !keyword.trim()) return [];
      return actor.searchGamesByTitle(keyword.trim());
    },
    enabled: !!actor && !isFetching && keyword.trim().length > 0,
    staleTime: 10_000,
  });
}

export function useAddGame() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (game: Game) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addGame(game);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["games"] });
    },
  });
}

export function useGamesByPlatform(platform: Platform) {
  const { actor, isFetching } = useActor();
  return useQuery<Game[]>({
    queryKey: ["games", "platform", platform],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listGamesByPlatform(platform);
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}
