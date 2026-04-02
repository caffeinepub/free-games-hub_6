import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronRight, Play, Star, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import type { Game } from "../backend";
import { getGameInitials, getGenreGradient } from "../data/games";

interface HeroBannerProps {
  games: Game[];
  onPlayGame: (game: Game) => void;
}

export function HeroBanner({ games, onPlayGame }: HeroBannerProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (games.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIndex((i) => (i + 1) % games.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [games.length]);

  if (games.length === 0) {
    return (
      <div className="h-[420px] rounded-2xl bg-card border border-border animate-pulse" />
    );
  }

  const activeGame = games[activeIndex];
  const gradient = getGenreGradient(activeGame.genre);
  const initials = getGameInitials(activeGame.title);

  return (
    <div className="relative rounded-2xl overflow-hidden h-[420px] lg:h-[480px] border border-border">
      {/* Background Art */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeGame.id.toString()}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.5 }}
          className={`absolute inset-0 bg-gradient-to-br ${gradient}`}
        >
          {/* Decorative large initials */}
          <div className="absolute right-0 top-0 bottom-0 w-1/2 flex items-center justify-center opacity-10">
            <span
              className="font-display font-black text-[18vw] text-white leading-none select-none"
              style={{ textShadow: "0 0 80px white" }}
            >
              {initials}
            </span>
          </div>
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-between p-6 lg:p-10">
        <div>
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
            <span>Free Games</span>
            <ChevronRight className="h-3 w-3" />
            <span className="text-primary">{activeGame.genre}</span>
          </div>

          {/* Badges */}
          <div className="flex gap-2 mb-4">
            <Badge
              className="text-xs font-bold px-2 py-0.5 rounded-full border-0"
              style={{
                background: "oklch(0.845 0.155 86)",
                color: "oklch(0.15 0.02 86)",
              }}
            >
              FREE
            </Badge>
            {activeGame.isNew && (
              <Badge
                className="text-xs font-bold px-2 py-0.5 rounded-full border-0"
                style={{
                  background: "oklch(0.67 0.18 228)",
                  color: "oklch(0.1 0.01 240)",
                }}
              >
                NEW
              </Badge>
            )}
            <Badge
              variant="outline"
              className="text-xs font-medium px-2 py-0.5 rounded-full border-border text-muted-foreground"
            >
              {activeGame.platform}
            </Badge>
          </div>

          {/* Title */}
          <AnimatePresence mode="wait">
            <motion.h1
              key={`${activeGame.id.toString()}-title`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="font-display font-black text-4xl lg:text-6xl text-white uppercase tracking-tight leading-none mb-4 text-glow-pink"
              style={{ maxWidth: "60%" }}
            >
              {activeGame.title}
            </motion.h1>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.p
              key={`${activeGame.id.toString()}-desc`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="text-sm text-muted-foreground max-w-md leading-relaxed line-clamp-2"
            >
              {activeGame.description}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* CTA + Pagination */}
        <div className="flex items-end justify-between">
          <div className="flex items-center gap-3">
            <Button
              onClick={() => onPlayGame(activeGame)}
              className="rounded-full font-bold px-6 py-2.5 h-auto bg-primary text-primary-foreground hover:bg-primary/90 glow-pink border-0"
              data-ocid="hero.play_button"
            >
              <Play className="h-4 w-4 mr-2 fill-current" />
              PLAY FOR FREE NOW
            </Button>
            <Button
              variant="outline"
              className="rounded-full font-medium px-5 py-2.5 h-auto border-border text-foreground hover:bg-muted/50"
              data-ocid="hero.details_button"
            >
              <Star className="h-4 w-4 mr-2" />
              Details
            </Button>
          </div>

          {/* Pagination dots */}
          {games.length > 1 && (
            <div className="flex items-center gap-2">
              {games.map((game, i) => (
                <button
                  key={game.id.toString()}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === activeIndex
                      ? "w-8 bg-primary"
                      : "w-2 bg-white/30 hover:bg-white/50"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                  data-ocid={`hero.pagination_${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right: Genre icon decoration */}
      <div className="absolute top-6 right-6 flex items-center gap-2 opacity-60">
        <Zap className="h-4 w-4 text-primary" />
        <span className="text-xs font-medium text-muted-foreground">
          {activeGame.genre}
        </span>
      </div>
    </div>
  );
}
