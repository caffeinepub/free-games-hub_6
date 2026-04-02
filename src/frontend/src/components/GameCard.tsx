import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Globe, Monitor, Play, Smartphone } from "lucide-react";
import { motion } from "motion/react";
import type { Game } from "../backend";
import { Platform } from "../backend";
import { getGameInitials, getGenreGradient } from "../data/games";

interface GameCardProps {
  game: Game;
  onPlay: (game: Game) => void;
  index?: number;
}

function PlatformIcon({ platform }: { platform: Platform }) {
  if (platform === Platform.PC) return <Monitor className="h-3 w-3" />;
  if (platform === Platform.Mobile) return <Smartphone className="h-3 w-3" />;
  return <Globe className="h-3 w-3" />;
}

export function GameCard({ game, onPlay, index = 0 }: GameCardProps) {
  const gradient = getGenreGradient(game.genre);
  const initials = getGameInitials(game.title);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      className="group relative flex flex-col rounded-xl border border-border bg-card overflow-hidden card-hover cursor-pointer"
      data-ocid={`games.item.${index + 1}`}
    >
      {/* Card Art */}
      <div
        className={`relative h-40 bg-gradient-to-br ${gradient} flex items-center justify-center overflow-hidden`}
      >
        {/* Decorative initials */}
        <span className="font-display font-black text-5xl text-white/15 select-none">
          {initials}
        </span>

        {/* Centered initials overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-16 w-16 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
            <span className="font-display font-black text-2xl text-white">
              {initials}
            </span>
          </div>
        </div>

        {/* Badges on card art */}
        <div className="absolute top-2 left-2 flex gap-1.5">
          <span
            className="text-[10px] font-bold px-1.5 py-0.5 rounded-md"
            style={{
              background: "oklch(0.845 0.155 86)",
              color: "oklch(0.15 0.02 86)",
            }}
          >
            FREE
          </span>
          {game.isNew && (
            <span
              className="text-[10px] font-bold px-1.5 py-0.5 rounded-md"
              style={{
                background: "oklch(0.67 0.18 228)",
                color: "oklch(0.1 0.01 240)",
              }}
            >
              NEW
            </span>
          )}
        </div>

        {/* Platform badge */}
        <div className="absolute top-2 right-2">
          <span className="flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-black/40 backdrop-blur-sm text-white/80">
            <PlatformIcon platform={game.platform} />
            {game.platform}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-col gap-2 p-3 flex-1">
        <h3 className="font-semibold text-sm text-foreground leading-tight line-clamp-1 group-hover:text-primary transition-colors">
          {game.title}
        </h3>
        <Badge
          variant="outline"
          className="self-start text-[10px] px-2 py-0 h-5 rounded-full border-border text-muted-foreground"
        >
          {game.genre}
        </Badge>

        <div className="mt-auto pt-2">
          <Button
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onPlay(game);
            }}
            className="w-full h-8 rounded-full text-xs font-bold border-0 glow-cyan"
            style={{
              background: "oklch(0.67 0.18 228)",
              color: "oklch(0.1 0.01 240)",
            }}
            data-ocid={`games.item.play_button.${index + 1}`}
          >
            <Play className="h-3 w-3 mr-1.5 fill-current" />
            Play Free
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
