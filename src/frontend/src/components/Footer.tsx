import { Zap } from "lucide-react";
import { SiGithub, SiInstagram, SiLinkedin, SiX } from "react-icons/si";

export function Footer() {
  const year = new Date().getFullYear();
  const utm = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer className="border-t border-border py-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg btn-gradient flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-background" />
            </div>
            <span className="font-display font-bold text-base">
              <span className="gradient-text-cyan-purple">Creators</span>
              <span className="text-foreground">Hub</span>
            </span>
          </div>

          {/* Tagline */}
          <p className="text-muted-foreground text-sm text-center">
            Apne content ko ek naya makaam dijiye — with the power of AI.
          </p>

          {/* Social */}
          <div className="flex items-center gap-4">
            {[
              { Icon: SiX, href: "#", label: "X / Twitter" },
              { Icon: SiInstagram, href: "#", label: "Instagram" },
              { Icon: SiLinkedin, href: "#", label: "LinkedIn" },
              { Icon: SiGithub, href: "#", label: "GitHub" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="text-muted-foreground hover:text-neon-cyan transition-colors"
                data-ocid="footer.link"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {year} CreatorsHub. All rights reserved.</p>
          <p>
            Built with ❤️ using{" "}
            <a
              href={utm}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neon-cyan hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
