import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { SlidersHorizontal } from "lucide-react";
import { useMemo } from "react";
import type { Game } from "../backend";
import { Platform } from "../backend";
import { GENRES } from "../data/games";
import { GameCard } from "./GameCard";

interface GameGridProps {
  games: Game[];
  isLoading: boolean;
  searchQuery: string;
  activePlatform: string;
  activeGenre: string;
  onPlatformChange: (p: string) => void;
  onGenreChange: (g: string) => void;
  onPlayGame: (game: Game) => void;
}

export function GameGrid({
  games,
  isLoading,
  searchQuery,
  activePlatform,
  activeGenre,
  onPlatformChange,
  onGenreChange,
  onPlayGame,
}: GameGridProps) {
  const filtered = useMemo(() => {
    let result = games;

    if (activePlatform !== "All") {
      result = result.filter(
        (g) => g.platform === activePlatform || g.platform === Platform.Both,
      );
    }
    if (activeGenre !== "All") {
      result = result.filter((g) => g.genre === activeGenre);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.genre.toLowerCase().includes(q),
      );
    }

    return result;
  }, [games, activePlatform, activeGenre, searchQuery]);

  const skeletonKeys = ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6", "sk7", "sk8"];

  return (
    <section>
      {/* Section Header + Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        <h2 className="font-display font-bold text-2xl text-foreground">
          Explore Free Games
          {filtered.length > 0 && (
            <span className="ml-2 text-base font-normal text-muted-foreground">
              ({filtered.length})
            </span>
          )}
        </h2>

        {/* Filters */}
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-muted-foreground shrink-0" />
          <Select value={activePlatform} onValueChange={onPlatformChange}>
            <SelectTrigger
              className="h-8 w-32 rounded-full text-xs border-border bg-input"
              data-ocid="games.platform.select"
            >
              <SelectValue placeholder="Platform" />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border">
              <SelectItem value="All">All Platforms</SelectItem>
              <SelectItem value={Platform.PC}>PC</SelectItem>
              <SelectItem value={Platform.Mobile}>Mobile</SelectItem>
            </SelectContent>
          </Select>

          <Select value={activeGenre} onValueChange={onGenreChange}>
            <SelectTrigger
              className="h-8 w-36 rounded-full text-xs border-border bg-input"
              data-ocid="games.genre.select"
            >
              <SelectValue placeholder="Genre" />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border">
              {GENRES.map((g) => (
                <SelectItem key={g} value={g}>
                  {g === "All" ? "All Genres" : g}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Grid */}
      {isLoading ? (
        <div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          data-ocid="games.loading_state"
        >
          {skeletonKeys.map((key) => (
            <div
              key={key}
              className="rounded-xl border border-border overflow-hidden"
            >
              <Skeleton className="h-40 w-full rounded-none" />
              <div className="p-3 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
                <Skeleton className="h-8 w-full rounded-full" />
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-16 text-center"
          data-ocid="games.empty_state"
        >
          <div className="h-16 w-16 rounded-2xl bg-muted/50 flex items-center justify-center mb-4">
            <SlidersHorizontal className="h-8 w-8 text-muted-foreground" />
          </div>
          <p className="text-foreground font-semibold mb-1">No games found</p>
          <p className="text-sm text-muted-foreground">
            Try adjusting your filters or search query.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((game, i) => (
            <GameCard
              key={game.id.toString()}
              game={game}
              onPlay={onPlayGame}
              index={i}
            />
          ))}
        </div>
      )}
    </section>
  );
}
