import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import abstractBg from "@assets/generated_images/abstract_nightlife_luxury_texture.png";
import gourmetImg from "@assets/generated_images/gourmet_fine_dining_plate_dark_moody.png";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Cuisine() {
    const { scrollY } = useScroll();
    // Parallax scrolling for the text
    const x = useTransform(scrollY, [0, 500], [0, -100]);

    return (
        <div className="pt-24 min-h-screen bg-black">
            <section className="py-20 relative min-h-[90vh]">
                {/* Background Elements */}
                <div className="absolute inset-0 opacity-20 bg-cover bg-center mix-blend-overlay" style={{ backgroundImage: `url(${abstractBg})` }} />

                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="text-center mb-20">
                        <span className="text-primary font-sans uppercase tracking-[0.3em] font-semibold text-xs mb-4 block">The Palate</span>
                        <h1 className="text-4xl md:text-6xl font-heading font-normal text-white tracking-tight leading-none">Refined Tastes</h1>
                    </div>

                    <div className="grid lg:grid-cols-12 gap-12 items-center">
                        <div className="lg:col-span-5">
                            <p className="text-white/60 text-lg font-light leading-relaxed mb-8">
                                Our cuisine is a sophisticated fusion of global techniques and hyper-local ingredients. We move beyond the traditional braai into the realm of gastronomic art. sourcing from the finest suppliers in the Western Cape.
                            </p>

                            <div className="mt-12">
                                <h3 className="text-primary font-sans uppercase tracking-widest text-xs mb-6">Signature Dishes</h3>
                                <ul className="space-y-6 font-heading text-2xl text-white/90">
                                    <li className="border-b border-white/10 pb-4 flex justify-between items-center group cursor-pointer hover:text-primary hover:border-primary transition-all">
                                        <div>
                                            <span className="block">Seared Scallops & Truffle</span>
                                            <span className="block text-xs font-sans text-white/30 mt-1 uppercase tracking-wider font-light">Pea puree, parmesan foam</span>
                                        </div>
                                        <ArrowRight className="opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
                                    </li>
                                    <li className="border-b border-white/10 pb-4 flex justify-between items-center group cursor-pointer hover:text-primary hover:border-primary transition-all">
                                        <div>
                                            <span className="block">Wagyu Beef Tataki</span>
                                            <span className="block text-xs font-sans text-white/30 mt-1 uppercase tracking-wider font-light">Ponzu jelly, crispy garlic</span>
                                        </div>
                                        <ArrowRight className="opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
                                    </li>
                                    <li className="border-b border-white/10 pb-4 flex justify-between items-center group cursor-pointer hover:text-primary hover:border-primary transition-all">
                                        <div>
                                            <span className="block">West Coast Crayfish</span>
                                            <span className="block text-xs font-sans text-white/30 mt-1 uppercase tracking-wider font-light">Thermidor style, cognac reduction</span>
                                        </div>
                                        <ArrowRight className="opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
                                    </li>
                                    <li className="border-b border-white/10 pb-4 flex justify-between items-center group cursor-pointer hover:text-primary hover:border-primary transition-all">
                                        <div>
                                            <span className="block">Deconstructed Malva</span>
                                            <span className="block text-xs font-sans text-white/30 mt-1 uppercase tracking-wider font-light">Amarula custard, apricot gel</span>
                                        </div>
                                        <ArrowRight className="opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
                                    </li>
                                </ul>
                            </div>

                            <div className="mt-12">
                                <Link href="/contact">
                                    <Button className="bg-white text-black hover:bg-primary font-sans uppercase tracking-widest" asChild>
                                        <a href="/contact">Request Full Menu</a>
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        <div className="lg:col-span-7 relative">
                            <motion.div
                                initial={{ clipPath: "inset(100% 0 0 0)" }}
                                whileInView={{ clipPath: "inset(0 0 0 0)" }}
                                transition={{ duration: 1.2, ease: "easeOut" }}
                                viewport={{ once: true }}
                                className="h-[700px] w-full"
                            >
                                <img src={gourmetImg} alt="Fine Dining" className="w-full h-full object-cover grayscale0 hover:grayscale transition-all duration-1000" />
                            </motion.div>
                        </div>
                    </div>
                </div>

                {/* Marquee Text */}
                <div className="overflow-hidden py-10 mt-20 border-t border-white/5 border-b mb-10">
                    <motion.div style={{ x }} className="flex whitespace-nowrap gap-20 opacity-20">
                        <span className="text-8xl font-heading font-thin uppercase text-white">Taste The Night</span>
                        <span className="text-8xl font-heading font-thin uppercase text-white">Cape Town Luxury</span>
                        <span className="text-8xl font-heading font-thin uppercase text-white">Private Dining</span>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
