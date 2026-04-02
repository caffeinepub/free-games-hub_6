import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Gamepad2, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export function Header({ searchQuery, onSearchChange }: HeaderProps) {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-border"
      style={{
        background: "oklch(0.135 0.022 240 / 0.95)",
        backdropFilter: "blur(16px)",
      }}
    >
      <div className="container mx-auto flex h-[72px] items-center gap-4 px-4 lg:px-6">
        {/* Logo */}
        <a
          href="/"
          className="flex items-center gap-2 shrink-0"
          data-ocid="nav.link"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/20 border border-primary/30">
            <Gamepad2 className="h-5 w-5 text-primary" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight text-foreground hidden sm:block">
            Pixel<span className="text-primary">Vault</span>
          </span>
        </a>

        {/* Primary Nav */}
        <nav className="hidden lg:flex items-center gap-1 ml-6">
          {["Explore", "PC Games", "Mobile Games", "Genres"].map((item) => (
            <button
              key={item}
              type="button"
              className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-muted/50"
              data-ocid="nav.link"
            >
              {item}
            </button>
          ))}
        </nav>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Desktop Search */}
        <div className="relative hidden md:block w-56 lg:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search games..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 pr-4 h-9 rounded-full border-border bg-input text-sm focus-visible:ring-primary/50"
            data-ocid="header.search_input"
          />
          <AnimatePresence>
            {searchQuery && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={() => onSearchChange("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile Search Toggle */}
        <button
          type="button"
          className="md:hidden text-muted-foreground hover:text-foreground"
          onClick={() => setMobileSearchOpen((v) => !v)}
          data-ocid="header.search_input"
          aria-label="Toggle search"
        >
          <Search className="h-5 w-5" />
        </button>

        {/* Auth Buttons */}
        <div className="hidden sm:flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-foreground"
            data-ocid="nav.login_button"
          >
            Log In
          </Button>
          <Button
            size="sm"
            className="rounded-full font-semibold bg-primary text-primary-foreground hover:bg-primary/90 glow-pink border-0"
            data-ocid="nav.signup_button"
          >
            Sign Up
          </Button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <AnimatePresence>
        {mobileSearchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-border px-4 py-3"
          >
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search games..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-9 h-9 rounded-full border-border bg-input text-sm"
                autoFocus
                data-ocid="header.search_input"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
