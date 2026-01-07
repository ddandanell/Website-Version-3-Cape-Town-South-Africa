import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle, ChefHat, Sparkles, Utensils } from "lucide-react";
import heroBg from "@assets/generated_images/luxury_rooftop_dining_cape_town_night.png"; // reusing hero for now
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

export default function Process() {
    const steps = [
        {
            icon: MessageCircle,
            title: "1. The Inquiry",
            desc: "Reach out via WhatsApp or our booking form. Tell us your dates, location (e.g., Clifton, Camps Bay), and guest count. We'll respond within 2 hours with availability."
        },
        {
            icon: ChefHat,
            title: "2. Menu Curation",
            desc: "Our executive chef will schedule a brief consultation to understand your palate. Do you prefer a seafood-heavy tasting menu or a wagyu-focused braai? We design a bespoke menu just for you."
        },
        {
            icon: CheckCircle2,
            title: "3. Confirmation",
            desc: "Once the menu is approved, a 50% deposit secures your date. We handle all logistics from this point on – you just need to be hungry."
        },
        {
            icon: Sparkles,
            title: "4. The Transformation",
            desc: "On the day, our team arrives 90 minutes prior. We bring everything: ingredients, cookware, table decor, and staff. Your villa kitchen becomes a Michelin-star pass."
        },
        {
            icon: Utensils,
            title: "5. Service & Cleanup",
            desc: "Enjoy a seamless dining experience. After the final course, we clean the kitchen to a spotless state 'better than we found it', leaving you to enjoy the rest of your evening."
        }
    ];

    return (
        <div className="pt-24 min-h-screen">
            <section className="py-20 bg-background relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4">

                    <div className="text-center mb-24">
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-primary font-sans uppercase tracking-[0.3em] font-semibold text-xs mb-4 block"
                        >
                            How It Works
                        </motion.span>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-6xl font-heading font-normal text-white tracking-tight leading-none"
                        >
                            From Concept to Course
                        </motion.h1>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeInUp}
                                className="bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition-colors duration-500 group"
                            >
                                <div className="mb-6 p-4 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 transition-colors">
                                    <step.icon className="w-8 h-8 text-primary" />
                                </div>
                                <h3 className="text-2xl font-heading text-white mb-4">{step.title}</h3>
                                <p className="text-white/60 font-light leading-relaxed">
                                    {step.desc}
                                </p>
                            </motion.div>
                        ))}

                        {/* CTA Card */}
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeInUp}
                            className="bg-primary border border-primary p-8 flex flex-col justify-center items-center text-center group cursor-pointer"
                        >
                            <h3 className="text-2xl font-heading text-black mb-4 uppercase tracking-widest">Ready to Start?</h3>
                            <p className="text-black/70 font-sans mb-8">
                                Dates for the summer season fill up fast. Secure your private chef today.
                            </p>
                            <Link href="/contact">
                                <Button className="bg-black text-white hover:bg-white hover:text-black w-full uppercase tracking-widest" asChild>
                                    <a href="/contact">Book Now</a>
                                </Button>
                            </Link>
                        </motion.div>
                    </div>

                </div>
            </section>
        </div>
    );
}
