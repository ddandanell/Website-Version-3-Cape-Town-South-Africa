import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

export default function FAQ() {
    return (
        <div className="pt-24 min-h-screen">
            <section className="py-20 bg-black">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="text-center mb-20">
                        <span className="text-primary font-sans uppercase tracking-[0.3em] font-semibold text-xs mb-4 block">Knowledge Base</span>
                        <h1 className="text-4xl md:text-6xl font-heading font-normal text-white tracking-tight leading-none">Questions & Details</h1>
                    </div>

                    <div className="space-y-16">
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                            <h3 className="text-primary font-sans uppercase tracking-widest text-xs mb-6 border-b border-white/10 pb-2">Booking & Logistics</h3>
                            <Accordion type="single" collapsible className="w-full">
                                <AccordionItem value="item-1" className="border-white/10">
                                    <AccordionTrigger className="font-heading text-xl text-white hover:text-primary hover:no-underline text-left">How far in advance should we book?</AccordionTrigger>
                                    <AccordionContent className="text-white/60 font-light leading-relaxed">
                                        For peak summer season (December to February), we recommend booking at least 3-4 weeks in advance, especially for weekend sunsets. For last-minute "spontaneous" requests, we have a priority line for VIP members, but availability cannot be guaranteed.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="item-2" className="border-white/10">
                                    <AccordionTrigger className="font-heading text-xl text-white hover:text-primary hover:no-underline text-left">What is included in the "Chef Service" fee?</AccordionTrigger>
                                    <AccordionContent className="text-white/60 font-light leading-relaxed">
                                        The fee covers the chef's professional time, menu design, personal shopping (sourcing premium ingredients from top suppliers), on-site preparation, cooking, plating, and a thorough kitchen cleanup associated with the meal. It does not include the cost of ingredients, which are billed separately, or gratuity.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="item-3" className="border-white/10">
                                    <AccordionTrigger className="font-heading text-xl text-white hover:text-primary hover:no-underline text-left">Do you travel outside the City Bowl?</AccordionTrigger>
                                    <AccordionContent className="text-white/60 font-light leading-relaxed">
                                        Yes. While we specialize in the Atlantic Seaboard (Camps Bay, Clifton, Bantry Bay, Llandudno), we service the Southern Suburbs (Constantia, Bishopscourt) and the Winelands (Stellenbosch, Franschhoek). A travel surcharge applies for locations more than 15km from the CBD.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="item-cancel" className="border-white/10">
                                    <AccordionTrigger className="font-heading text-xl text-white hover:text-primary hover:no-underline text-left">What is your cancellation policy?</AccordionTrigger>
                                    <AccordionContent className="text-white/60 font-light leading-relaxed">
                                        We require a 50% deposit to secure the date. Cancellations made more than 7 days in advance are fully refundable. Cancellations within 7 days forfeit the deposit to cover the chef's reserved time. Cancellations within 48 hours are liable for the full fee plus any cost of ingredients already purchased.
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                            <h3 className="text-primary font-sans uppercase tracking-widest text-xs mb-6 border-b border-white/10 pb-2">Food & Experience</h3>
                            <Accordion type="single" collapsible className="w-full">
                                <AccordionItem value="item-4" className="border-white/10">
                                    <AccordionTrigger className="font-heading text-xl text-white hover:text-primary hover:no-underline text-left">Can you pair wines with the menu?</AccordionTrigger>
                                    <AccordionContent className="text-white/60 font-light leading-relaxed">
                                        Absolutely. This is our specialty. We work with local sommeliers to source rare vintages from the Swartland and Hemel-en-Aarde valley that you won't find in standard bottle stores. We can provide a full pairing for each course.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="item-5" className="border-white/10">
                                    <AccordionTrigger className="font-heading text-xl text-white hover:text-primary hover:no-underline text-left">Do you do Halaal / Vegan / Gluten-Free?</AccordionTrigger>
                                    <AccordionContent className="text-white/60 font-light leading-relaxed">
                                        We respect all dietary lifestyles. Our chefs are trained to create "restrictive" menus that feel indulgent, not limited. We have dedicated cookware for strict Halaal requirements upon request. Please inform us of all allergies during the booking process.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="item-6" className="border-white/10">
                                    <AccordionTrigger className="font-heading text-xl text-white hover:text-primary hover:no-underline text-left">What about staff and equipment?</AccordionTrigger>
                                    <AccordionContent className="text-white/60 font-light leading-relaxed">
                                        For groups larger than 6, we mandate a waiter/butler to ensure the service flows effortlessly. We can also provide mixologists and cleaners. If your villa kitchen is under-equipped, we will bring our own knives, pots, and specialized tools. We can also rent plateware, glassware, and linen if needed.
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
}
