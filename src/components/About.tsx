import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Leaf, Heart, Globe, Sun } from "lucide-react";
import meditationImage from "@/assets/meditation-group.jpg";

const objectives = [
  {
    icon: Leaf,
    title: "Holistic Health",
    description: "Integrate Yoga, Ayurveda, and Health Food for complete wellness and longevity.",
  },
  {
    icon: Heart,
    title: "Healing & Prevention",
    description: "Explore Yogic intervention for lifestyle diseases and mental well-being.",
  },
  {
    icon: Globe,
    title: "Global Harmony",
    description: "Spread awareness about Indian Culture and Heritage for promoting global peace.",
  },
  {
    icon: Sun,
    title: "Self-Realisation",
    description: "Experience Pure Consciousness and its impact on human existence.",
  },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-background bg-pattern-lotus" ref={ref}>
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium tracking-wider uppercase text-sm">
            About the Festival
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Universal Yoga Consciousness
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-elevated">
              <img
                src={meditationImage}
                alt="Group meditation session"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-earth/40 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-lg hidden md:block">
              <p className="font-serif text-3xl font-bold">12th</p>
              <p className="text-sm">Edition</p>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              <strong className="text-foreground">Universal Yoga Consciousness (UYCON)</strong>, established in 1988, is a registered charitable mission for the propagation of Yoga, Ayurveda, Sanskrit, Indian philosophy, and Vedanta.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The Global Yoga Fest 2026 brings together world-renowned Yoga Masters, medical experts, research scholars, and spiritual seekers from across the globe to explore the wisdom of consciousness through Yoga.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              This programme is designed to fulfil objectives of holistic health and healing, leading to mental and psychological wellness, ultimately offering the scope for Self-realisation – the state of <em className="text-primary font-medium">Kaivalya</em>.
            </p>

            {/* Stats */}
            <div className="flex gap-8 pt-4">
              <div>
                <p className="font-serif text-4xl font-bold text-primary">35+</p>
                <p className="text-sm text-muted-foreground">Years of Legacy</p>
              </div>
              <div>
                <p className="font-serif text-4xl font-bold text-primary">30+</p>
                <p className="text-sm text-muted-foreground">Yoga Masters</p>
              </div>
              <div>
                <p className="font-serif text-4xl font-bold text-primary">7</p>
                <p className="text-sm text-muted-foreground">Days of Wisdom</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Objectives Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground text-center mb-10">
            Festival Objectives
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {objectives.map((obj, index) => (
              <motion.div
                key={obj.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className="bg-card p-6 rounded-xl border border-border card-elevated text-center"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <obj.icon className="w-7 h-7 text-primary" />
                </div>
                <h4 className="font-serif text-xl font-semibold text-foreground mb-2">
                  {obj.title}
                </h4>
                <p className="text-muted-foreground text-sm">{obj.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
