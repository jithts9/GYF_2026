import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Leaf, 
  Plane, 
  Apple, 
  Milk, 
  Palette, 
  ShoppingBag, 
  Home, 
  Utensils 
} from "lucide-react";

const expoCategories = [
  {
    icon: Leaf,
    title: "Arogya Wellness Expo",
    description: "Holistic health and wellness products",
  },
  {
    icon: Plane,
    title: "Wellness Tourism Expo",
    description: "Travel and wellness retreat destinations",
  },
  {
    icon: Apple,
    title: "Health Food & Organic Farming",
    description: "Natural and organic food products",
  },
  {
    icon: Milk,
    title: "Cow Farming & Products",
    description: "Traditional cow-based products",
  },
  {
    icon: Palette,
    title: "Artisan Products Expo",
    description: "Handcrafted artisanal goods",
  },
  {
    icon: ShoppingBag,
    title: "Yoga Props & Cotton Clothes",
    description: "Yoga equipment and traditional garments",
  },
  {
    icon: Home,
    title: "Wellness Space Expo",
    description: "Wellness-focused living spaces",
  },
  {
    icon: Utensils,
    title: "Health Food Courts",
    description: "Delicious vegetarian health cuisines",
  },
];

const Expo = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="expo" className="section-padding bg-secondary/5" ref={ref}>
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium tracking-wider uppercase text-sm">
            21st – 24th March 2026
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Darshan Expo 2026
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A four-day expo featuring wellness products, organic foods, artisan crafts, and much more from across India and beyond.
          </p>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Expo Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {expoCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.08 }}
              className="bg-card p-6 rounded-xl border border-border card-elevated group cursor-pointer"
            >
              <div className="w-14 h-14 bg-secondary/10 group-hover:bg-secondary/20 rounded-xl flex items-center justify-center mb-4 transition-colors">
                <category.icon className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                {category.title}
              </h3>
              <p className="text-sm text-muted-foreground">{category.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="bg-card rounded-2xl p-8 border border-border max-w-3xl mx-auto">
            <h3 className="font-serif text-2xl font-bold text-foreground mb-4">
              Somnath Cultural Festival
            </h3>
            <p className="text-muted-foreground mb-4">
              Every evening, experience the magic of Indian classical arts with performances in:
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {["Bharatnatyam", "Mohiniyattam", "Kathak", "Classical Music"].map((art) => (
                <span
                  key={art}
                  className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium"
                >
                  {art}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Expo;
