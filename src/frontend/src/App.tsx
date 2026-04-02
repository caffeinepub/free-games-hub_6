import { Toaster } from "@/components/ui/sonner";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import type { Game } from "./backend";
import { Platform } from "./backend";
import { Footer } from "./components/Footer";
import { GameGrid } from "./components/GameGrid";
import { Header } from "./components/Header";
import { HeroBanner } from "./components/HeroBanner";
import { PlayModal } from "./components/PlayModal";
import { Sidebar } from "./components/Sidebar";
import { SEED_GAMES } from "./data/games";
import { useActor } from "./hooks/useActor";
import { useFeaturedGames, useListAllGames } from "./hooks/useQueries";

const SEED_KEY = "pixelvault_seeded_v1";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activePlatform, setActivePlatform] = useState("All");
  const [activeGenre, setActiveGenre] = useState("All");
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [playModalOpen, setPlayModalOpen] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);

  const { actor, isFetching: actorFetching } = useActor();
  const { data: allGames = [], isLoading: gamesLoading } = useListAllGames();
  const { data: featuredGames = [] } = useFeaturedGames();
  const queryClient = useQueryClient();

  // Seed on first load
  useEffect(() => {
    if (!actor || actorFetching || gamesLoading || isSeeding) return;
    if (localStorage.getItem(SEED_KEY)) return;
    if (allGames.length > 0) {
      localStorage.setItem(SEED_KEY, "1");
      return;
    }

    async function seed() {
      setIsSeeding(true);
      try {
        const seedGamesWithId: Game[] = SEED_GAMES.map((g, i) => ({
          ...g,
          id: BigInt(i + 1),
        }));

        for (const game of seedGamesWithId) {
          await actor!.addGame(game);
        }

        localStorage.setItem(SEED_KEY, "1");
        await queryClient.invalidateQueries({ queryKey: ["games"] });
        toast.success("Game library loaded!", {
          description: `${SEED_GAMES.length} free-to-play games added.`,
        });
      } catch {
        toast.error("Failed to load game library", {
          description: "Please refresh the page to try again.",
        });
      } finally {
        setIsSeeding(false);
      }
    }

    seed();
  }, [
    actor,
    actorFetching,
    gamesLoading,
    allGames.length,
    isSeeding,
    queryClient,
  ]);

  function handlePlayGame(game: Game) {
    setSelectedGame(game);
    setPlayModalOpen(true);
  }

  // Compute counts for sidebar
  const gameCounts = useMemo(() => {
    const counts: Record<string, number> = { All: allGames.length };
    for (const g of allGames) {
      if (g.platform === Platform.PC || g.platform === Platform.Both) {
        counts[Platform.PC] = (counts[Platform.PC] ?? 0) + 1;
      }
      if (g.platform === Platform.Mobile || g.platform === Platform.Both) {
        counts[Platform.Mobile] = (counts[Platform.Mobile] ?? 0) + 1;
      }
    }
    return counts;
  }, [allGames]);

  const genreCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const g of allGames) {
      counts[g.genre] = (counts[g.genre] ?? 0) + 1;
    }
    return counts;
  }, [allGames]);

  const isLoading = gamesLoading || actorFetching || isSeeding;

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "oklch(0.115 0.018 240)" }}
    >
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="flex-1">
        <div className="container mx-auto px-4 lg:px-6 py-6">
          {/* Hero Banner */}
          <div className="mb-8">
            <HeroBanner games={featuredGames} onPlayGame={handlePlayGame} />
          </div>

          {/* Main content: two-column layout */}
          <div className="flex gap-6">
            {/* Left: main game grid */}
            <div className="flex-1 min-w-0">
              <GameGrid
                games={allGames}
                isLoading={isLoading}
                searchQuery={searchQuery}
                activePlatform={activePlatform}
                activeGenre={activeGenre}
                onPlatformChange={setActivePlatform}
                onGenreChange={setActiveGenre}
                onPlayGame={handlePlayGame}
              />
            </div>

            {/* Right: sidebar */}
            <div className="hidden lg:block w-64 shrink-0">
              <div
                className="sticky top-24 rounded-2xl border border-border p-4"
                style={{ background: "oklch(0.135 0.022 240)" }}
              >
                <Sidebar
                  activePlatform={activePlatform}
                  activeGenre={activeGenre}
                  onPlatformChange={setActivePlatform}
                  onGenreChange={setActiveGenre}
                  gameCounts={gameCounts}
                  genreCounts={genreCounts}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      <PlayModal
        game={selectedGame}
        open={playModalOpen}
        onClose={() => setPlayModalOpen(false)}
      />

      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          style: {
            background: "oklch(0.148 0.024 240)",
            border: "1px solid oklch(0.22 0.02 240)",
            color: "oklch(0.965 0.008 240)",
          },
        }}
      />
    </div>
  );
}
