import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Category = "All" | "AI Writing" | "AI Images" | "Content Creation";

const FILTERS: Category[] = [
  "All",
  "AI Writing",
  "AI Images",
  "Content Creation",
];

const galleryItems = [
  {
    id: 1,
    src: "/assets/uploads/images-019d24cf-fb35-70c0-b744-832470c03279-1.jpeg",
    title: "Human-AI Collaboration",
    categories: ["AI Writing"] as Category[],
  },
  {
    id: 2,
    src: "/assets/uploads/human-and-robotic-hands-reaching-out-to-connect-against-a-futuristic-technological-background-symbol-019d24cf-fc48-7779-b114-a2dc79892459-2.jpg",
    title: "Reaching Beyond Boundaries",
    categories: ["AI Images"] as Category[],
  },
  {
    id: 3,
    src: "/assets/uploads/man-his-thirties-wearing-virtual-reality-glasses-playing-video-games-virtual-reality-headset-fashion-019d24cf-fc5a-732e-aba2-bab74cfa7e9a-3.jpg",
    title: "Immersive Virtual Reality",
    categories: ["AI Images", "Content Creation"] as Category[],
  },
  {
    id: 4,
    src: "/assets/uploads/futuristic-technology-interaction-stockcake-019d24cf-fcc4-772f-b433-863055e45b28-4.jpg",
    title: "Futuristic Holographic Interface",
    categories: ["AI Writing", "AI Images"] as Category[],
  },
  {
    id: 5,
    src: "/assets/uploads/abstract-photography-38-019d24cf-fce7-722a-9946-0917e5c6bb99-5.jpg",
    title: "Abstract Color Swirl",
    categories: ["AI Writing", "AI Images"] as Category[],
  },
  {
    id: 6,
    src: "/assets/uploads/screenshot_20260325_140012_chrome-019d24cf-fd3d-71fc-828d-8ba2501e03ef-6.jpg",
    title: "Robotic Arm — Neon Blue",
    categories: ["AI Images", "Content Creation"] as Category[],
  },
  {
    id: 7,
    src: "/assets/uploads/screenshot_20260325_135848_chrome-019d24cf-fd40-73cd-9066-2203d19c2999-7.jpg",
    title: "Robotic Arm — Neon Red",
    categories: ["AI Images", "Content Creation"] as Category[],
  },
  {
    id: 8,
    src: "/assets/uploads/screenshot_20260325_135938_chrome-019d24cf-fd52-734b-8533-e3d24e9a98e4-8.jpg",
    title: "Hands Across Reality",
    categories: ["AI Images", "Content Creation"] as Category[],
  },
  {
    id: 9,
    src: "/assets/uploads/1576489733946_creative_eye_painting_16069.1687415893-019d24d0-0003-70da-be22-0868c82db015-9.jpg",
    title: "Creative Eye — Colorful Vision",
    categories: ["AI Images", "Content Creation"] as Category[],
  },
];

const categoryColor: Record<Category, string> = {
  All: "oklch(0.88 0.16 200)",
  "AI Writing": "oklch(0.60 0.20 270)",
  "AI Images": "oklch(0.57 0.22 295)",
  "Content Creation": "oklch(0.70 0.25 330)",
};

export function Gallery() {
  const [activeFilter, setActiveFilter] = useState<Category>("All");

  const filtered =
    activeFilter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.categories.includes(activeFilter));

  return (
    <section id="gallery" className="py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-neon-purple text-sm font-semibold tracking-widest uppercase mb-3">
            Portfolio
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-4">
            Featured <span className="gradient-text">Work</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-base">
            A showcase of our best AI-powered creations across writing, images,
            and full-spectrum content.
          </p>
        </motion.div>

        {/* Filter Pills */}
        <div
          className="flex flex-wrap justify-center gap-2 mb-10"
          data-ocid="gallery.panel"
        >
          {FILTERS.map((filter) => {
            const isActive = filter === activeFilter;
            const color = categoryColor[filter];
            return (
              <button
                type="button"
                key={filter}
                data-ocid="gallery.tab"
                onClick={() => setActiveFilter(filter)}
                className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 border"
                style={{
                  borderColor: isActive ? color : "oklch(0.20 0.04 265)",
                  background: isActive ? `${color}20` : "transparent",
                  color: isActive ? color : "oklch(0.72 0.03 265)",
                  boxShadow: isActive ? `0 0 16px ${color}30` : "none",
                }}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          data-ocid="gallery.list"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="bg-card rounded-xl border border-border overflow-hidden card-hover group"
                data-ocid={`gallery.item.${index + 1}`}
              >
                {/* Image */}
                <div
                  className="relative overflow-hidden"
                  style={{ aspectRatio: "16/10" }}
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-display font-semibold text-base text-foreground mb-3">
                    {item.title}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {item.categories.map((cat) => (
                      <span
                        key={cat}
                        className="px-2.5 py-0.5 rounded-full text-xs font-medium border"
                        style={{
                          color: categoryColor[cat],
                          borderColor: `${categoryColor[cat]}40`,
                          background: `${categoryColor[cat]}10`,
                        }}
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
