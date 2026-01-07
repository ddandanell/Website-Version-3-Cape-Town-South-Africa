import { motion } from "framer-motion";
import campsBayImg from "@assets/generated_images/stunning_camps_bay_sunset_view.png";
import constantiaImg from "@assets/generated_images/constantia_wine_estate_aerial.png";
import cliftonImg from "@assets/generated_images/clifton_4th_beach_yacht_scene.png";
import llandudnoImg from "@assets/generated_images/llandudno_beach_private_villa.png";

const locations = [
    {
        name: "Camps Bay",
        desc: "The heart of Cape Town's sunset strip. We cater to the most exclusive villas on the Platinum Mile. Whether you are hosting a pre-drink session before heading to Caprice or a full sit-down dinner overlooking the ocean, our team is well-versed in the layout and logistics of Camps Bay's top properties.",
        image: campsBayImg,
        vibe: "Sunset Cocktails"
    },
    {
        name: "Clifton",
        desc: "Wind-free evenings and yacht parties. Our chefs are experts in compact luxury galley kitchens often found in the bungalows on 4th Beach. We specialize in light, seafood-centric menus that match the breezy, barefoot luxury of Clifton.",
        image: cliftonImg,
        vibe: "Beachside Luxury"
    },
    {
        name: "Constantia",
        desc: "Historic wine estates and sprawling lawns. Perfect for long, lazy garden lunches and grand dinners. We love the heritage feel of Constantia and often bring fire-cooking elements to utilize the expansive outdoor spaces.",
        image: constantiaImg,
        vibe: "Old Money Elegance"
    },
    {
        name: "Llandudno",
        desc: "Secluded, private, and pristine. The ultimate hideaway for discreet, high-profile gatherings. Llandudno's exclusivity demands a higher level of privacy, which our staff is trained to provide. Perfect for intimate celebrations away from the city buzz.",
        image: llandudnoImg,
        vibe: "Exclusive Privacy"
    },
    {
        name: "Bantry Bay",
        desc: "Perched on the rocks, Bantry Bay offers wind-free luxury. We cater to many of the apartment blocks and private homes here, focusing on sophisticated, modern dining experiences.",
        image: campsBayImg, // Reusing distinct image for now or placeholder
        vibe: "Wind-Free Cliffside"
    },
    {
        name: "Bishopscourt",
        desc: "Home to ambassadors and consulates. We provide high-end catering for diplomatic events and private family gatherings in these grand residences.",
        image: constantiaImg, // Reusing
        vibe: "Grand Estates"
    }
];

export default function Locations() {
    return (
        <div className="pt-24 min-h-screen">
            <section className="py-20 bg-background">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-20">
                        <span className="text-primary font-sans uppercase tracking-[0.3em] font-semibold text-xs mb-4 block">Service Areas</span>
                        <h1 className="text-4xl md:text-6xl font-heading font-normal text-white tracking-tight leading-none">Where We Pour</h1>
                        <p className="mt-6 text-white/60 max-w-2xl mx-auto font-light">
                            We service the entire Atlantic Seaboard and City Bowl. Travel surcharges apply for areas further afield like Franschhoek or Stellebosch.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {locations.map((loc, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative h-[500px] overflow-hidden cursor-pointer border border-white/5"
                            >
                                <img
                                    src={loc.image}
                                    alt={loc.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500" />

                                <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    <span className="text-primary text-[10px] uppercase tracking-widest font-bold mb-3 block">{loc.vibe}</span>
                                    <h3 className="text-3xl font-heading text-white mb-4">{loc.name}</h3>
                                    <p className="text-white/80 text-sm font-light opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 leading-relaxed">
                                        {loc.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
