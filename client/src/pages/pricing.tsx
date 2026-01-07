import { motion } from "framer-motion";
import { CheckCircle2, Gem } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";

export default function Pricing() {
    return (
        <div className="pt-24 min-h-screen">
            <section className="py-20 bg-background">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="text-center mb-20">
                        <span className="text-primary font-sans uppercase tracking-[0.3em] font-semibold text-xs mb-4 block">Investment</span>
                        <h1 className="text-4xl md:text-6xl font-heading font-normal text-white tracking-tight leading-none">Transparent Rates</h1>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                            <Card className="bg-white/5 border border-white/10 backdrop-blur-sm p-8 hover:bg-white/10 transition-colors duration-500 group h-full flex flex-col justify-between">
                                <div>
                                    <div className="mb-6">
                                        <span className="text-primary font-sans text-xs uppercase tracking-widest">The Essentials</span>
                                        <h3 className="text-3xl font-heading text-white mt-2">Private Chef</h3>
                                    </div>
                                    <div className="flex items-baseline gap-2 mb-8">
                                        <span className="text-4xl font-heading text-white">R900</span>
                                        <span className="text-white/40 font-light">/ hour</span>
                                    </div>
                                    <p className="text-white/60 text-sm mb-6 font-light">
                                        Perfect for family dinners, BBQs, or casual gatherings where the focus is on good food and relaxation.
                                    </p>
                                    <ul className="space-y-4 mb-8 text-white/70 font-light text-sm">
                                        <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-primary" /> <span>Professional Chef Service</span></li>
                                        <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-primary" /> <span>Menu Planning & Sourcing</span></li>
                                        <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-primary" /> <span>Prep, Cook & Clean</span></li>
                                        <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-primary" /> <span>Ingredients billed at cost</span></li>
                                    </ul>
                                </div>
                                <Link href="/contact">
                                    <Button className="w-full bg-transparent border border-white/20 text-white hover:bg-primary hover:text-black hover:border-primary transition-all duration-300 font-sans uppercase tracking-widest text-xs h-12" asChild>
                                        <a href="/contact">Start Planning</a>
                                    </Button>
                                </Link>
                            </Card>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
                            <Card className="bg-gradient-to-br from-primary/20 to-secondary/10 border border-primary/20 backdrop-blur-sm p-8 relative overflow-hidden h-full flex flex-col justify-between">
                                <div className="absolute top-0 right-0 bg-primary text-black text-[10px] font-bold uppercase px-3 py-1 tracking-widest">Recommended</div>
                                <div>
                                    <div className="mb-6">
                                        <span className="text-primary font-sans text-xs uppercase tracking-widest">Full Experience</span>
                                        <h3 className="text-3xl font-heading text-white mt-2">Chef + Sommelier</h3>
                                    </div>
                                    <div className="flex items-baseline gap-2 mb-8">
                                        <span className="text-4xl font-heading text-white">Custom</span>
                                        <span className="text-white/40 font-light">Quote</span>
                                    </div>
                                    <p className="text-white/60 text-sm mb-6 font-light">
                                        The ultimate indulgence. For special occasions, dinner parties, and when you want to impress.
                                    </p>
                                    <ul className="space-y-4 mb-8 text-white/80 font-light text-sm">
                                        <li className="flex items-center gap-3"><Gem size={16} className="text-primary" /> <span>Chef & Mixologist/Sommelier</span></li>
                                        <li className="flex items-center gap-3"><Gem size={16} className="text-primary" /> <span>Table Styling & Decor</span></li>
                                        <li className="flex items-center gap-3"><Gem size={16} className="text-primary" /> <span>Full Event Management</span></li>
                                        <li className="flex items-center gap-3"><Gem size={16} className="text-primary" /> <span>Detailed Wine Pairing</span></li>
                                    </ul>
                                </div>
                                <Link href="/contact">
                                    <Button className="w-full bg-primary text-black hover:bg-white transition-all duration-300 font-sans uppercase tracking-widest text-xs h-12 font-bold shadow-[0_0_20px_rgba(234,179,8,0.3)]" asChild>
                                        <a href="/contact">Inquire for VIP</a>
                                    </Button>
                                </Link>
                            </Card>
                        </motion.div>
                    </div>

                    <div className="mt-16 text-center max-w-2xl mx-auto">
                        <p className="text-white/40 text-sm font-light italic leading-relaxed">
                            * Minimum booking duration of 4 hours applies. Ingredients are always billed separately at cost price + 10% handling fee.
                            Travel rates apply for locations &gt;15km from Cape Town City Centre. Rates subject to change during peak holiday season (20 Dec - 5 Jan).
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
