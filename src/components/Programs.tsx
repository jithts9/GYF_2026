import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Calendar, Clock, Users, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ayurvedaImage from "@/assets/ayurveda.jpg";

const programs = [
  {
    id: "conclave",
    title: "World Peace Conclave",
    date: "21st March 2026",
    description: "A platform for eminent souls to deliver the philosophy of life and living on the traditional line of Yoga. Experience teachings from living masters, sannyasins, scientists and scholars.",
    highlights: [
      "Philosophy of life and harmonious coexistence",
      "Interfaith dialogue for social harmony",
      "Teachings of Yoga, Vedanta & Spirituality",
    ],
  },
  {
    id: "conference",
    title: "Conference on Yoga & Consciousness",
    date: "21st – 23rd March 2026",
    description: "International Conference and Workshop on Yoga: Consciousness and Human Potential. Explore the science and philosophy of self-realisation with world-renowned experts.",
    highlights: [
      "Keynote addresses & invited lectures",
      "Research paper presentations",
      "Panel discussions & experiential workshops",
      "Awards for best presentations",
    ],
  },
  {
    id: "cancer",
    title: "Yoga & Nutrition for Cancer Care",
    date: "24th – 25th March 2026",
    description: "International workshop providing evidence-based knowledge on Yoga and nutrition for cancer patients and survivors. Led by experienced yoga masters, medical experts and nutritionists.",
    highlights: [
      "Clinical research presentations",
      "Practical yoga sessions for patients",
      "Diet demonstration sessions",
      "Therapeutic relevance discussions",
    ],
  },
  {
    id: "ayurveda",
    title: "Ayurveda for Cancer Care",
    date: "26th – 27th March 2026",
    description: "Workshop on Ayurvedic prophylactic and therapeutic measures for cancer management alongside modern medical interventions.",
    highlights: [
      "Lifestyle modifications & rehabilitation",
      "Detoxification & rejuvenation therapy",
      "Ayurvedic medicinal protocols",
      "Study on effective medicinal plants",
    ],
    image: ayurvedaImage,
  },
  {
    id: "meditation",
    title: "Meditation Workshop",
    date: "26th – 27th March 2026",
    description: "A panacea for human suffering and Self-realisation. Learn from experienced meditation masters from diverse traditions including Darshan Dhyan.",
    highlights: [
      "Traditional understanding from ancient literature",
      "Training by renowned masters",
      "Scientific study on meditation",
      "Group yoga meditation practice",
    ],
  },
];

const dailyPrograms = [
  { time: "6:00 AM – 9:00 AM", activity: "Yoga Teaching Sessions by Eminent Masters" },
  { time: "Morning", activity: "Theme-Based Lecture Demonstrations" },
  { time: "Afternoon", activity: "Conference Sessions & Workshops" },
  { time: "4:30 PM – 6:30 PM", activity: "Parallel Yoga Sessions" },
  { time: "Evening", activity: "Satsang, Spiritual Discourses & Cultural Festival" },
  { time: "Night", activity: "Somnath Cultural Festival – Classical Dance & Music" },
];

const Programs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState("conclave");

  return (
    <section id="programs" className="section-padding bg-muted/50" ref={ref}>
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium tracking-wider uppercase text-sm">
            What Awaits You
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Programs & Workshops
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Seven days of transformative experiences with world-renowned Yoga Masters, medical experts, and spiritual seekers.
          </p>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Programs Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="flex flex-wrap justify-center gap-2 bg-transparent mb-8 h-auto">
              {programs.map((program) => (
                <TabsTrigger
                  key={program.id}
                  value={program.id}
                  className="px-4 py-2 text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full border border-border"
                >
                  {program.title.split(" ").slice(0, 2).join(" ")}
                </TabsTrigger>
              ))}
            </TabsList>

            {programs.map((program) => (
              <TabsContent key={program.id} value={program.id}>
                <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-soft">
                  <div className="grid lg:grid-cols-2">
                    {/* Content */}
                    <div className="p-8 lg:p-12">
                      <div className="flex items-center gap-2 text-primary mb-4">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm font-medium">{program.date}</span>
                      </div>
                      <h3 className="font-serif text-3xl font-bold text-foreground mb-4">
                        {program.title}
                      </h3>
                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {program.description}
                      </p>
                      <h4 className="font-semibold text-foreground mb-3">Highlights:</h4>
                      <ul className="space-y-2 mb-6">
                        {program.highlights.map((highlight, index) => (
                          <li key={index} className="flex items-start gap-2 text-muted-foreground">
                            <ChevronRight className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                      <Button asChild>
                        <a href="#registration">Register for this Workshop</a>
                      </Button>
                    </div>
                    {/* Image */}
                    <div className="relative h-64 lg:h-auto">
                      <img
                        src={program.image || ayurvedaImage}
                        alt={program.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-card via-transparent to-transparent lg:block hidden" />
                    </div>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </motion.div>

        {/* Daily Schedule */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20"
        >
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground text-center mb-10">
            Daily Schedule
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {dailyPrograms.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                className="bg-card p-5 rounded-xl border border-border flex items-start gap-4"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-primary font-medium">{item.time}</p>
                  <p className="text-foreground font-medium">{item.activity}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Additional Programs */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-secondary/10 rounded-2xl p-8 border border-secondary/20">
            <h4 className="font-serif text-2xl font-bold text-foreground mb-4">
              More Experiences Await
            </h4>
            <div className="flex flex-wrap justify-center gap-3 text-sm">
              {[
                "Mass Yoga Sadhana",
                "Chanting of Yoga Texts",
                "Tea with Masters",
                "Group Yoga Demonstrations",
                "Satsang & Discourses",
                "Delhi Darshan Tour",
              ].map((item) => (
                <span
                  key={item}
                  className="bg-card px-4 py-2 rounded-full border border-border text-muted-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Programs;
