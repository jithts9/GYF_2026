import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Check, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const registrationData = {
  fullFest: {
    title: "Full Festival Pass",
    subtitle: "21st – 27th March 2026",
    description: "Access to all events, workshops, and sessions",
    indian: [
      { category: "University Students", early: "₹22,000", regular: "₹24,000", spot: "₹26,000" },
      { category: "Delegates", early: "₹25,000", regular: "₹27,000", spot: "₹30,000" },
      { category: "Corporate Delegates", early: "₹30,000", regular: "₹32,000", spot: "₹35,000" },
    ],
    foreign: [
      { category: "Delegates", early: "€700", regular: "€750", spot: "€800" },
      { category: "South Asian Delegates", early: "$525", regular: "$550", spot: "$600" },
    ],
    includes: [
      "All programs & workshops",
      "Vegetarian food & refreshments",
      "Conference kit",
      "8 days shared accommodation (foreign nationals)",
    ],
  },
  conference: {
    title: "Conference Pass",
    subtitle: "21st – 23rd March 2026",
    description: "Yoga: Consciousness and Human Potential",
    indian: [
      { category: "University Students", early: "₹4,500", regular: "₹5,000", spot: "₹5,500" },
      { category: "Delegates", early: "₹6,000", regular: "₹7,000", spot: "₹8,000" },
      { category: "Corporate Delegates", early: "₹9,000", regular: "₹10,000", spot: "₹11,000" },
    ],
    foreign: [
      { category: "Delegates", early: "€300", regular: "€350", spot: "€400" },
      { category: "South Asian Delegates", early: "$225", regular: "$250", spot: "$300" },
    ],
    includes: [
      "Conference participation",
      "Vegetarian lunch & refreshments",
      "Conference kit",
      "3 days shared AC accommodation (foreign nationals)",
    ],
  },
  workshops: {
    title: "Individual Workshops",
    subtitle: "Various dates",
    description: "Choose specific workshops",
    indian: [
      { category: "Cancer Care Workshop (2 days)", early: "₹5,500", regular: "₹6,000", spot: "₹6,500" },
      { category: "Ayurveda Workshop (2 days)", early: "₹5,500", regular: "₹6,000", spot: "₹6,500" },
      { category: "Meditation Workshop (2 days)", early: "₹5,000", regular: "₹5,500", spot: "₹6,000" },
      { category: "Pranayama Workshop (1 day)", early: "₹2,000", regular: "₹2,500", spot: "₹3,000" },
    ],
    foreign: [
      { category: "Cancer Care / Ayurveda", early: "€225", regular: "€250", spot: "€300" },
      { category: "Meditation Workshop", early: "€160", regular: "€200", spot: "€225" },
      { category: "Pranayama Workshop", early: "€75", regular: "€80", spot: "€90" },
    ],
    includes: [
      "Workshop participation",
      "Vegetarian food & refreshments",
      "Workshop kit & certificate",
      "Shared AC accommodation (foreign nationals)",
    ],
  },
};

const Registration = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState("fullFest");

  const currentData = registrationData[activeTab as keyof typeof registrationData];

  return (
    <section id="registration" className="section-padding bg-background" ref={ref}>
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium tracking-wider uppercase text-sm">
            Join Us
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Registration
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Early bird discounts available until 28th February 2026. Choose your preferred pass type below.
          </p>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Registration Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="flex justify-center gap-2 bg-transparent mb-8 h-auto flex-wrap">
              <TabsTrigger
                value="fullFest"
                className="px-6 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg border border-border"
              >
                Full Festival
              </TabsTrigger>
              <TabsTrigger
                value="conference"
                className="px-6 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg border border-border"
              >
                Conference Only
              </TabsTrigger>
              <TabsTrigger
                value="workshops"
                className="px-6 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg border border-border"
              >
                Individual Workshops
              </TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab}>
              <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-soft">
                {/* Header */}
                <div className="bg-primary/5 p-6 md:p-8 border-b border-border">
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
                    {currentData.title}
                  </h3>
                  <p className="text-primary font-medium">{currentData.subtitle}</p>
                  <p className="text-muted-foreground mt-2">{currentData.description}</p>
                </div>

                <div className="p-6 md:p-8">
                  {/* Indian Nationals */}
                  <div className="mb-8">
                    <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                      <span className="text-xl">🇮🇳</span> Indian Nationals
                    </h4>
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Category</TableHead>
                            <TableHead className="text-center">
                              <div className="text-primary font-semibold">Early Bird</div>
                              <div className="text-xs text-muted-foreground">Before 28th Feb</div>
                            </TableHead>
                            <TableHead className="text-center">
                              <div>Regular</div>
                              <div className="text-xs text-muted-foreground">After 28th Feb</div>
                            </TableHead>
                            <TableHead className="text-center">
                              <div>Spot</div>
                              <div className="text-xs text-muted-foreground">20th March</div>
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {currentData.indian.map((row, index) => (
                            <TableRow key={index}>
                              <TableCell className="font-medium">{row.category}</TableCell>
                              <TableCell className="text-center text-primary font-semibold">
                                {row.early}
                              </TableCell>
                              <TableCell className="text-center">{row.regular}</TableCell>
                              <TableCell className="text-center">{row.spot}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>

                  {/* Foreign Nationals */}
                  <div className="mb-8">
                    <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                      <span className="text-xl">🌍</span> Foreign Nationals
                    </h4>
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Category</TableHead>
                            <TableHead className="text-center">
                              <div className="text-primary font-semibold">Early Bird</div>
                            </TableHead>
                            <TableHead className="text-center">Regular</TableHead>
                            <TableHead className="text-center">Spot</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {currentData.foreign.map((row, index) => (
                            <TableRow key={index}>
                              <TableCell className="font-medium">{row.category}</TableCell>
                              <TableCell className="text-center text-primary font-semibold">
                                {row.early}
                              </TableCell>
                              <TableCell className="text-center">{row.regular}</TableCell>
                              <TableCell className="text-center">{row.spot}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>

                  {/* What's Included */}
                  <div className="bg-muted/50 rounded-xl p-6 mb-6">
                    <h4 className="font-semibold text-foreground mb-3">Registration Includes:</h4>
                    <div className="grid md:grid-cols-2 gap-2">
                      {currentData.includes.map((item, index) => (
                        <div key={index} className="flex items-center gap-2 text-muted-foreground">
                          <Check className="w-4 h-4 text-secondary" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                    <div className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>Dormitory accommodation available at ₹500/day. Hotel accommodation at actual cost.</span>
                    </div>
                    <Button size="lg" asChild>
                      <a href="mailto:globalyogafestindia@gmail.com">Register Now</a>
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Payment Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 grid md:grid-cols-2 gap-6"
        >
          <div className="bg-card rounded-xl border border-border p-6">
            <h4 className="font-serif text-xl font-bold text-foreground mb-4">Payment Details</h4>
            <div className="space-y-2 text-sm">
              <p><strong>Bank:</strong> State Bank of India – Ollur, Thrissur, Kerala</p>
              <p><strong>Account Name:</strong> Universal Yoga Consciousness – Yoga Fest 2026</p>
              <p><strong>Account No:</strong> 67029434938</p>
              <p><strong>IFSC Code:</strong> SBIN0070266</p>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              After payment, email receipt to globalyogafest2026@gmail.com
            </p>
          </div>

          <div className="bg-card rounded-xl border border-border p-6">
            <h4 className="font-serif text-xl font-bold text-foreground mb-4">Concessions Available</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-secondary mt-0.5" />
                <span><strong>Students:</strong> Valid institution certificate required</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-secondary mt-0.5" />
                <span><strong>Senior Citizens (65+):</strong> 20% concession with age proof</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-secondary mt-0.5" />
                <span><strong>Groups (12+):</strong> Special group discounts available</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Registration;
