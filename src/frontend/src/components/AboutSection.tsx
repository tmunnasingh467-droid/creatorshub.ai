import { Brain, Globe, Rocket } from "lucide-react";
import { motion } from "motion/react";

const pillars = [
  {
    icon: Brain,
    title: "AI-First Thinking",
    desc: "We integrate the latest AI models into every workflow — from ideation to final delivery.",
    color: "oklch(0.88 0.16 200)",
  },
  {
    icon: Rocket,
    title: "Rapid Creation",
    desc: "Generate high-quality content 10× faster than traditional methods without compromising quality.",
    color: "oklch(0.57 0.22 295)",
  },
  {
    icon: Globe,
    title: "Global Reach",
    desc: "Multilingual support and culturally aware content for audiences across the world.",
    color: "oklch(0.70 0.25 330)",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 section-bg-alt">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-neon-cyan text-sm font-semibold tracking-widest uppercase mb-3">
              About Us
            </p>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-6">
              Innovation meets <span className="gradient-text">Creativity</span>
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed mb-4">
              CreatorsHub ek ultimate platform hai jahaan cutting-edge
              technology aur human creativity ka sangam hota hai. Hum believe
              karte hain ki AI sirf ek tool nahi — yeh ek creative partner hai.
            </p>
            <p className="text-muted-foreground text-base leading-relaxed">
              Our platform empowers creators, marketers, and businesses to
              produce stunning AI-generated content that resonates with their
              audience and achieves real results.
            </p>
          </motion.div>

          {/* Right: Pillars */}
          <div className="flex flex-col gap-5">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex gap-4 items-start bg-card rounded-xl p-5 border border-border card-hover"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `${pillar.color}18`,
                      border: `1px solid ${pillar.color}30`,
                    }}
                  >
                    <Icon className="w-5 h-5" style={{ color: pillar.color }} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-foreground mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
