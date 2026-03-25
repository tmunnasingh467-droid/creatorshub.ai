import {
  BarChart3,
  ChevronRight,
  ImageIcon,
  Layers,
  Megaphone,
  PenLine,
  Search,
} from "lucide-react";
import { motion } from "motion/react";

const GALLERY_THUMBS = [
  "/assets/uploads/futuristic-technology-interaction-stockcake-019d24cf-fcc4-772f-b433-863055e45b28-4.jpg",
  "/assets/uploads/screenshot_20260325_140012_chrome-019d24cf-fd3d-71fc-828d-8ba2501e03ef-6.jpg",
  "/assets/uploads/abstract-photography-38-019d24cf-fce7-722a-9946-0917e5c6bb99-5.jpg",
];

const services = [
  {
    id: "ai-writing",
    icon: PenLine,
    title: "AI Writing",
    desc: "Generate compelling, human-like articles, stories, and copy powered by state-of-the-art language models.",
    color: "neon-cyan",
  },
  {
    id: "seo-blog",
    icon: Search,
    title: "SEO Blog Posts",
    desc: "Rank higher on search engines with AI-optimized blog posts crafted around strategic keywords and intent.",
    color: "neon-blue",
  },
  {
    id: "copywriting",
    icon: Megaphone,
    title: "Copywriting",
    desc: "Persuasive ad copy, product descriptions, and marketing materials that convert visitors into customers.",
    color: "neon-purple",
  },
  {
    id: "ai-images",
    icon: ImageIcon,
    title: "AI Images",
    desc: "Stunning AI-generated visuals — illustrations, concepts, portraits, and abstract art on demand.",
    color: "neon-magenta",
    thumbs: GALLERY_THUMBS,
  },
  {
    id: "content-creation",
    icon: Layers,
    title: "Content Creation",
    desc: "Full-spectrum content strategy: social media, video scripts, newsletters, and brand storytelling.",
    color: "neon-cyan",
  },
  {
    id: "data-driven",
    icon: BarChart3,
    title: "Data-Driven Results",
    desc: "Every piece of content is backed by analytics, audience insights, and performance metrics for measurable ROI.",
    color: "neon-purple",
  },
];

const colorMap: Record<string, string> = {
  "neon-cyan": "oklch(0.88 0.16 200)",
  "neon-blue": "oklch(0.60 0.20 270)",
  "neon-purple": "oklch(0.57 0.22 295)",
  "neon-magenta": "oklch(0.70 0.25 330)",
};

export function ServicesGrid() {
  const scrollToGallery = () => {
    document.querySelector("#gallery")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="py-24 section-bg-alt">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-neon-cyan text-sm font-semibold tracking-widest uppercase mb-3">
            What We Offer
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-4">
            Comprehensive <span className="gradient-text">AI Services</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-base">
            From intelligent writing to stunning visuals — everything you need
            to create exceptional AI-powered content.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            const accentColor = colorMap[service.color];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-card rounded-xl p-6 border border-border card-hover gradient-border group"
              >
                {/* Icon */}
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                  style={{
                    background: `${accentColor}18`,
                    border: `1px solid ${accentColor}30`,
                  }}
                >
                  <Icon className="w-5 h-5" style={{ color: accentColor }} />
                </div>

                <h3 className="font-display font-bold text-lg text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {service.desc}
                </p>

                {/* Thumbnail strip for AI Images card */}
                {service.thumbs && (
                  <div className="flex gap-1.5 mb-4">
                    {service.thumbs.map((src) => (
                      <div
                        key={src}
                        className="flex-1 rounded overflow-hidden h-12"
                      >
                        <img
                          src={src}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={scrollToGallery}
                  className="inline-flex items-center gap-1 text-xs font-medium transition-colors"
                  style={{ color: accentColor }}
                  data-ocid="services.link"
                >
                  Learn More <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
