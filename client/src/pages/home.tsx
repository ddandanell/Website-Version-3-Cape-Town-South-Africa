import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Star } from "lucide-react";
import heroBg from "@assets/generated_images/luxury_rooftop_dining_cape_town_night.png";
import { Button } from "@/components/ui/button";

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 400]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <div className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      <motion.div
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background z-10" />
        <img
          src={heroBg}
          alt="Luxury Rooftop Dining"
          className="w-full h-full object-cover scale-105"
        />
      </motion.div>

      <div className="relative z-20 text-center px-4 max-w-6xl mx-auto mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex flex-col items-center"
        >
          <span className="text-primary font-sans uppercase tracking-[0.5em] text-xs md:text-sm mb-6 border border-primary/30 px-4 py-2 rounded-full bg-black/30 backdrop-blur-sm">Cape Town &middot; Private Dining</span>
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-heading font-medium text-white mb-8 leading-[0.9] tracking-tight">
            The Night <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-primary italic pr-2">Is Yours</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-lg md:text-xl text-white/70 mb-12 max-w-2xl mx-auto font-light leading-relaxed font-sans"
        >
          Curated culinary experiences for the city's most exclusive gatherings.
          <br className="hidden md:block" />From Camps Bay rooftops to private Constantia estates.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <Link href="/contact">
            <Button size="lg" className="bg-primary hover:bg-white text-black font-sans text-xs px-10 py-7 uppercase tracking-[0.2em] rounded-none transition-all duration-300" asChild>
              <a href="/contact">Inquire Now</a>
            </Button>
          </Link>
          <Link href="/experience">
            <a className="group flex items-center gap-2 text-white/80 hover:text-primary transition-colors font-sans text-xs uppercase tracking-widest border-b border-transparent hover:border-primary pb-1">
              <span>Explore The Vibe</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </Link>
        </motion.div>
      </div>

      <motion.div
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <span className="text-[10px] uppercase tracking-widest text-white/40">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent"></div>
      </motion.div>
    </div>
  );
}

function SectionPreview({ title, subtitle, link, linkText, align = "center" }: { title: string, subtitle: string, link: string, linkText: string, align?: "left" | "center" }) {
  return (
    <section className="py-24 bg-background border-t border-white/5">
      <div className={`max-w-7xl mx-auto px-4 ${align === "center" ? "text-center" : "text-left"}`}>
        <span className="text-primary font-sans uppercase tracking-[0.3em] font-semibold text-xs mb-4 block">{subtitle}</span>
        <h2 className="text-4xl md:text-6xl font-heading font-normal text-white tracking-tight leading-none mb-8">{title}</h2>
        <Link href={link}>
          <Button variant="outline" className="border-white/20 text-white hover:bg-white hover:text-black font-sans uppercase tracking-widest" asChild>
            <a href={link}>{linkText}</a>
          </Button>
        </Link>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Hero />
      <SectionPreview
        subtitle="The Experience"
        title="Not Just Dinner. An Event."
        link="/experience"
        linkText="Discover More"
      />
      <section className="py-32 bg-secondary/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 text-center">
          <Star className="w-8 h-8 text-primary mx-auto mb-6" />
          <p className="font-heading text-3xl md:text-5xl text-white leading-tight max-w-4xl mx-auto">
            "The most talked-about private dining experience in Cape Town this season."
          </p>
          <span className="block mt-8 text-sm font-sans uppercase tracking-widest text-white/40">Cape Town & Co. Magazine</span>
        </div>
      </section>

      <SectionPreview
        subtitle="The Palate"
        title="Refined Tastes"
        link="/cuisine"
        linkText="View Menu"
      />

      <SectionPreview
        subtitle="Service Areas"
        title="Camps Bay to Constantia"
        link="/locations"
        linkText="See Locations"
      />
    </div>
  );
}
