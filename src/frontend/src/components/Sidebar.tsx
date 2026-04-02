import { ChevronRight, Globe, Monitor, Smartphone } from "lucide-react";
import { motion } from "motion/react";
import { Platform } from "../backend";
import { GENRES } from "../data/games";

interface SidebarProps {
  activePlatform: string;
  activeGenre: string;
  onPlatformChange: (p: string) => void;
  onGenreChange: (g: string) => void;
  gameCounts: Record<string, number>;
  genreCounts: Record<string, number>;
}

const PLATFORM_ITEMS = [
  { label: "All Platforms", value: "All", icon: Globe },
  { label: "PC", value: Platform.PC, icon: Monitor },
  { label: "Mobile", value: Platform.Mobile, icon: Smartphone },
];

export function Sidebar({
  activePlatform,
  activeGenre,
  onPlatformChange,
  onGenreChange,
  gameCounts,
  genreCounts,
}: SidebarProps) {
  return (
    <aside className="space-y-6">
      {/* Platform filter */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3 px-1">
          Platform
        </h3>
        <ul className="space-y-0.5">
          {PLATFORM_ITEMS.map(({ label, value, icon: Icon }) => {
            const isActive = activePlatform === value;
            return (
              <li key={value}>
                <button
                  type="button"
                  onClick={() => onPlatformChange(value)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all ${
                    isActive
                      ? "bg-primary/15 text-primary font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`}
                  data-ocid="sidebar.platform.button"
                >
                  <span className="flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                  </span>
                  <span className="text-xs opacity-60">
                    {gameCounts[value] ?? 0}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Divider */}
      <div className="h-px bg-border" />

      {/* Genre filter */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3 px-1">
          Genres
        </h3>
        <ul className="space-y-0.5">
          {GENRES.map((genre) => {
            const isActive = activeGenre === genre;
            const count =
              genre === "All"
                ? Object.values(genreCounts).reduce((a, b) => a + b, 0)
                : (genreCounts[genre] ?? 0);
            return (
              <li key={genre}>
                <button
                  type="button"
                  onClick={() => onGenreChange(genre)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all ${
                    isActive
                      ? "bg-primary/15 text-primary font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`}
                  data-ocid="sidebar.genre.button"
                >
                  <span className="flex items-center gap-2">
                    <ChevronRight
                      className={`h-3 w-3 transition-transform ${
                        isActive ? "rotate-90 text-primary" : ""
                      }`}
                    />
                    {genre === "All" ? "All Genres" : genre}
                  </span>
                  <span className="text-xs opacity-60">{count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Recent Updates */}
      <div className="h-px bg-border" />
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3 px-1">
          Recent Updates
        </h3>
        <div className="space-y-1">
          {[
            "Season 10 Update",
            "New Battle Pass",
            "Holiday Event",
            "Balance Patch",
          ].map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07 }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-muted/50 cursor-pointer group"
            >
              <div className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
              <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors line-clamp-1">
                {item}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </aside>
  );
}
