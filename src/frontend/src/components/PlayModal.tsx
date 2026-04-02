import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CheckCircle2, ExternalLink, Gamepad2 } from "lucide-react";
import { motion } from "motion/react";
import type { Game } from "../backend";
import { Platform } from "../backend";
import { getGameInitials, getGenreGradient } from "../data/games";

interface PlayModalProps {
  game: Game | null;
  open: boolean;
  onClose: () => void;
}

export function PlayModal({ game, open, onClose }: PlayModalProps) {
  if (!game) return null;

  const gradient = getGenreGradient(game.genre);
  const initials = getGameInitials(game.title);

  const storeLinks = {
    [Platform.PC]: "Steam / Epic Games / Official Website",
    [Platform.Mobile]: "App Store / Google Play",
    [Platform.Both]: "Steam, Epic Games, App Store & Google Play",
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="max-w-md border-border p-0 overflow-hidden"
        style={{ background: "oklch(0.135 0.022 240)" }}
        data-ocid="play.dialog"
      >
        {/* Hero art */}
        <div
          className={`relative h-32 bg-gradient-to-br ${gradient} flex items-center justify-center`}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative z-10 h-20 w-20 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center"
          >
            <span className="font-display font-black text-3xl text-white">
              {initials}
            </span>
          </motion.div>
        </div>

        <div className="p-6">
          <DialogHeader className="mb-4 text-left">
            <div className="flex items-start justify-between">
              <div>
                <DialogTitle className="font-display font-black text-2xl text-foreground">
                  {game.title}
                </DialogTitle>
                <div className="flex items-center gap-2 mt-1.5">
                  <Badge
                    className="text-[10px] font-bold px-2 py-0 h-5 rounded-full border-0"
                    style={{
                      background: "oklch(0.845 0.155 86)",
                      color: "oklch(0.15 0.02 86)",
                    }}
                  >
                    FREE TO PLAY
                  </Badge>
                  <Badge
                    variant="outline"
                    className="text-[10px] px-2 py-0 h-5 rounded-full border-border text-muted-foreground"
                  >
                    {game.genre}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="text-[10px] px-2 py-0 h-5 rounded-full border-border text-muted-foreground"
                  >
                    {game.platform}
                  </Badge>
                </div>
              </div>
            </div>
            <DialogDescription className="mt-3 text-sm text-muted-foreground leading-relaxed">
              {game.description}
            </DialogDescription>
          </DialogHeader>

          {/* How to play */}
          <div
            className="rounded-xl border border-border p-4 mb-4"
            style={{ background: "oklch(0.115 0.018 240)" }}
          >
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
              <span className="text-sm font-semibold text-foreground">
                This game is free to play!
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Visit the official website or your platform's store to download
              and start playing for free. No purchase required.
            </p>
            <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
              <Gamepad2 className="h-3.5 w-3.5 text-accent shrink-0" />
              <span>
                Available on:{" "}
                <span className="text-accent font-medium">
                  {storeLinks[game.platform]}
                </span>
              </span>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              className="flex-1 rounded-full font-bold h-10 bg-primary text-primary-foreground hover:bg-primary/90 glow-pink border-0"
              data-ocid="play.confirm_button"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Go to Official Site
            </Button>
            <Button
              variant="outline"
              onClick={onClose}
              className="rounded-full font-medium h-10 border-border text-foreground hover:bg-muted/50"
              data-ocid="play.cancel_button"
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
