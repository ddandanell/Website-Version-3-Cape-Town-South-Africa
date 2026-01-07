import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";

export default function Contact() {
    return (
        <div className="pt-24 min-h-screen bg-black">
            <section className="py-20 relative overflow-hidden">
                {/* Texture overlay */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />

                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-start">
                        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
                            <span className="text-primary font-sans uppercase tracking-[0.3em] font-semibold text-xs mb-4 block">Reservations</span>
                            <h2 className="text-6xl md:text-8xl font-heading font-medium mb-12 leading-none text-white">
                                Make It <br /> Happen.
                            </h2>

                            <div className="space-y-8 font-light text-lg text-white/70">
                                <p>
                                    Available for bookings in Camps Bay, Clifton, Constantia, Bishopscourt, and Llandudno.
                                </p>
                                <div className="flex flex-col gap-2">
                                    <span className="text-xs uppercase tracking-widest text-primary">Direct Line (WhatsApp)</span>
                                    <a href="#" className="text-2xl font-heading text-white hover:text-primary transition-colors">+27 21 123 4567</a>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <span className="text-xs uppercase tracking-widest text-primary">Email</span>
                                    <a href="#" className="text-2xl font-heading text-white hover:text-primary transition-colors">bookings@luxchefcpt.com</a>
                                </div>
                            </div>
                        </motion.div>

                        <motion.form
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="space-y-8 bg-white/5 p-10 backdrop-blur-md border border-white/5"
                        >
                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-xs font-sans uppercase tracking-widest text-white/50">Name</label>
                                    <Input className="bg-transparent border-0 border-b border-white/20 rounded-none px-0 py-2 focus-visible:ring-0 focus-visible:border-primary text-white font-heading text-xl placeholder:text-white/20" placeholder="Your Name" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-sans uppercase tracking-widest text-white/50">Contact</label>
                                    <Input className="bg-transparent border-0 border-b border-white/20 rounded-none px-0 py-2 focus-visible:ring-0 focus-visible:border-primary text-white font-heading text-xl placeholder:text-white/20" placeholder="Mobile Number" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-sans uppercase tracking-widest text-white/50">Experience Type</label>
                                <select className="w-full bg-transparent border-0 border-b border-white/20 rounded-none px-0 py-2 focus:ring-0 focus:border-primary text-white font-heading text-xl">
                                    <option className="bg-black">Private Dinner (One Night)</option>
                                    <option className="bg-black">Villa Catering (Multi-day)</option>
                                    <option className="bg-black">Cocktail / Canapé Event</option>
                                    <option className="bg-black">Wedding / Special Event</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-sans uppercase tracking-widest text-white/50">Details</label>
                                <Textarea className="bg-transparent border-0 border-b border-white/20 rounded-none px-0 py-2 focus-visible:ring-0 focus-visible:border-primary text-white font-heading text-xl min-h-[100px] placeholder:text-white/20" placeholder="Tell us about your plans... (Date, Suburb, Guest Count)" />
                            </div>

                            <Button className="w-full bg-white text-black hover:bg-primary font-sans uppercase tracking-widest h-16 text-sm font-bold transition-all duration-500 mt-4">
                                Request Booking
                            </Button>
                        </motion.form>
                    </div>
                </div>
            </section>
        </div>
    );
}
