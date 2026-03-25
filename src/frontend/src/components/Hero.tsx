import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";

const HERO_IMG =
  "/assets/uploads/human-and-robotic-hands-reaching-out-to-connect-against-a-futuristic-technological-background-symbol-019d24cf-fc48-7779-b114-a2dc79892459-2.jpg";

export function Hero() {
  const scrollToGallery = () => {
    document.querySelector("#gallery")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center hero-bg-glow overflow-hidden"
      style={{ paddingTop: "68px" }}
    >
      {/* Decorative grid lines */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.88 0.16 200) 1px, transparent 1px), linear-gradient(90deg, oklch(0.88 0.16 200) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 md:py-24 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-neon-cyan/30 bg-neon-cyan/5 text-neon-cyan text-xs font-medium w-fit">
              <Sparkles className="w-3.5 h-3.5" />
              AI-Powered Content Creation
            </div>

            <h1 className="font-display font-extrabold leading-[1.05] tracking-tight text-5xl md:text-6xl lg:text-7xl">
              EXPLORE THE <span className="gradient-text">FUTURE</span> OF{" "}
              <span className="gradient-text-cyan-purple">CREATION</span>
            </h1>

            <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-lg">
              CreatorsHub ek ultimate platform hai jahaan aapko{" "}
              <span className="text-foreground font-medium">
                cutting-edge AI content creation
              </span>{" "}
              aur stunning AI images ka fusion milta hai. Hamara tool aapke
              dimaag ke har vichar ko reality mein badalta hai.
            </p>

            <p className="text-muted-foreground/70 text-sm leading-relaxed max-w-lg">
              From engaging articles to breath-taking visuals — innovation aur
              creativity ke is anokhe sangam mein humse juriye.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Button
                className="btn-gradient text-background font-bold rounded-full px-8 py-3 text-base neon-glow-cyan"
                data-ocid="hero.primary_button"
                onClick={scrollToGallery}
              >
                Explore Portfolio
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                className="rounded-full px-8 py-3 text-base border-border hover:border-neon-cyan/50 hover:bg-neon-cyan/5 hover:text-neon-cyan transition-all"
                data-ocid="hero.secondary_button"
                onClick={() =>
                  document
                    .querySelector("#services")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Our Services
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-4 border-t border-border/50">
              {[
                { val: "500+", label: "Projects Done" },
                { val: "50K+", label: "AI Images" },
                { val: "99%", label: "Client Satisfaction" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display font-bold text-xl gradient-text-cyan-purple">
                    {stat.val}
                  </div>
                  <div className="text-muted-foreground text-xs mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Hero Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
            className="relative flex justify-center items-center"
          >
            {/* Glow ring */}
            <div
              className="absolute inset-0 rounded-2xl animate-pulse-glow"
              style={{
                background:
                  "radial-gradient(ellipse at center, oklch(0.57 0.22 295 / 0.3) 0%, transparent 70%)",
              }}
            />

            {/* Image frame */}
            <div
              className="relative rounded-2xl overflow-hidden gradient-border animate-float"
              style={{ maxWidth: 520 }}
            >
              <img
                src={HERO_IMG}
                alt="Human and AI connecting — futuristic technology"
                className="w-full h-auto object-cover"
                style={{ aspectRatio: "16/11" }}
              />
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background/80 to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-4 -left-4 md:bottom-6 md:-left-8 glass border border-border rounded-xl px-4 py-3 shadow-lg"
            >
              <div className="text-xs text-muted-foreground">Powered by</div>
              <div className="font-display font-bold text-sm gradient-text">
                Advanced AI
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
