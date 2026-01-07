import { motion } from "framer-motion";
import { Music, GlassWater, Gem, Star, Quote } from "lucide-react";
import toastImg from "@assets/generated_images/elegant_evening_toast_champagne.png";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15
        }
    }
};

function SectionHeading({ subtitle, title, align = "center", dark = false }: { subtitle: string, title: string, align?: "left" | "center", dark?: boolean }) {
    return (
        <div className={`mb-20 ${align === "center" ? "text-center" : "text-left"}`}>
            <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-primary font-sans uppercase tracking-[0.3em] font-semibold text-xs mb-4 block"
            >
                {subtitle}
            </motion.span>
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className={`text-4xl md:text-6xl font-heading font-normal ${dark ? "text-white" : "text-white"} tracking-tight leading-none`}
            >
                {title}
            </motion.h2>
        </div>
    );
}

export default function Experience() {
    return (
        <div className="pt-24 min-h-screen">
            <section className="py-20 bg-background overflow-hidden">
                <div className="max-w-7xl mx-auto px-4">

                    <SectionHeading subtitle="The Experience" title="Beyond The Plate" align="center" dark />

                    <div className="grid md:grid-cols-2 gap-20 items-center mb-32">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <div className="aspect-[3/4] relative overflow-hidden rounded-sm">
                                <img src={toastImg} alt="Elegant Toast" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
                            </div>
                            <div className="absolute -bottom-10 -right-10 bg-white/5 backdrop-blur-xl border border-white/10 p-8 w-64 hidden md:block">
                                <p className="font-heading text-2xl text-white italic">"Unforgettable nights in the Mother City."</p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={staggerContainer}
                        >
                            <div className="space-y-12">
                                <div className="prose prose-invert max-w-none mb-12">
                                    <p className="text-xl text-white/80 font-light leading-relaxed">
                                        Dining with LuxChef is not merely about sustenance; it is a meticulously choreographed event designed to elevate your stay in Cape Town. We understand that our clients—whether international travelers, celebrities, or local connoisseurs—demand discretion, excellence, and a touch of theatricality.
                                    </p>
                                </div>

                                <motion.div variants={fadeInUp} className="group">
                                    <div className="flex items-start gap-6">
                                        <div className="p-3 bg-white/5 rounded-full text-primary group-hover:bg-primary group-hover:text-black transition-all duration-300">
                                            <Music size={24} strokeWidth={1.5} />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-heading text-white mb-2">Atmosphere Curation</h3>
                                            <p className="text-white/50 font-sans font-light leading-relaxed">
                                                We don't just cook; we set the scene. From playlist curation to table styling that matches your villa's aesthetic. We act as your private concierge for the evening, ensuring the lighting, sound, and mood are perfect.
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>

                                <motion.div variants={fadeInUp} className="group">
                                    <div className="flex items-start gap-6">
                                        <div className="p-3 bg-white/5 rounded-full text-primary group-hover:bg-primary group-hover:text-black transition-all duration-300">
                                            <GlassWater size={24} strokeWidth={1.5} />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-heading text-white mb-2">Mixology & Pairings</h3>
                                            <p className="text-white/50 font-sans font-light leading-relaxed">
                                                Private sommeliers and mixologists available. Sip rare local vintages or signature cocktails while the sun sets over Clifton. Our wine list is curated from private cellars in Stellenbosch and Franschhoek.
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>

                                <motion.div variants={fadeInUp} className="group">
                                    <div className="flex items-start gap-6">
                                        <div className="p-3 bg-white/5 rounded-full text-primary group-hover:bg-primary group-hover:text-black transition-all duration-300">
                                            <Gem size={24} strokeWidth={1.5} />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-heading text-white mb-2">Exclusive Access</h3>
                                            <p className="text-white/50 font-sans font-light leading-relaxed">
                                                Need a last-minute chef for an after-party? We cater to the spontaneous nature of Cape Town nightlife. We also facilitate introductions to other exclusive services in the city, from yacht charters to private security.
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Testimonials */}
                    <div className="mt-32">
                        <SectionHeading subtitle="Testimonials" title="What They Say" align="center" dark />

                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                {
                                    name: "Sarah Jenkins",
                                    role: "London, UK",
                                    text: "We rented a villa in Camps Bay for two weeks and LuxChef handled all our dinners. The convenience of having restaurant-quality food at home while watching the sunset was unbeatable."
                                },
                                {
                                    name: "Michael & David",
                                    role: "New York, USA",
                                    text: "The tasting menu was a journey through South African flavors. Each dish was explained with passion. It was the highlight of our honeymoon."
                                },
                                {
                                    name: "Elena K.",
                                    role: "Moscow, Russia",
                                    text: "Discreet, professional, and absolutely delicious. They managed our large family gathering seamlessly. The cleanup was thorough - not a spot left behind."
                                }
                            ].map((t, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.2 }}
                                    viewport={{ once: true }}
                                >
                                    <Card className="bg-white/5 border-white/10 text-white h-full">
                                        <CardContent className="pt-6">
                                            <Quote className="text-primary mb-4 w-8 h-8 opacity-50" />
                                            <p className="text-white/80 font-light mb-6 leading-relaxed italic">"{t.text}"</p>
                                            <div className="flex items-center gap-3">
                                                <Avatar className="h-10 w-10 border border-white/20">
                                                    <AvatarFallback className="bg-primary text-black font-bold">{t.name[0]}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <h4 className="font-heading text-sm">{t.name}</h4>
                                                    <span className="text-xs text-white/40 uppercase tracking-widest">{t.role}</span>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </section>
        </div>
    );
}
