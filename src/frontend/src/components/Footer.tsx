import { Gamepad2, Heart } from "lucide-react";

const footerLinks = {
  Games: ["All Games", "PC Games", "Mobile Games", "New Releases", "Featured"],
  Genres: ["Action", "Battle Royale", "RPG", "MOBA", "Shooter", "Strategy"],
  Community: ["Discord", "Forums", "Leaderboards", "Events", "Newsletter"],
  Company: [
    "About Us",
    "Blog",
    "Press Kit",
    "Privacy Policy",
    "Terms of Service",
  ],
};

export function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`;

  return (
    <footer
      className="border-t border-border"
      style={{ background: "oklch(0.135 0.022 240)" }}
    >
      <div className="container mx-auto px-4 lg:px-6 py-12">
        {/* Top: Logo + Links */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/20 border border-primary/30">
                <Gamepad2 className="h-4 w-4 text-primary" />
              </div>
              <span className="font-display font-bold text-base text-foreground">
                Pixel<span className="text-primary">Vault</span>
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Your ultimate destination for free-to-play games across PC and
              mobile platforms.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
                {group}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      type="button"
                      className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom: Copyright */}
        <div className="h-px bg-border mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>© {year} PixelVault. All rights reserved.</span>
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-foreground transition-colors"
          >
            Built with <Heart className="h-3 w-3 text-primary fill-primary" />{" "}
            using
            <span className="text-primary font-medium">caffeine.ai</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
