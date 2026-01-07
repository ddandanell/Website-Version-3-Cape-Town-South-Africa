import { Gem } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
    return (
        <footer className="bg-black text-white py-12 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-2">
                    <Gem className="h-5 w-5 text-primary" />
                    <span className="font-heading font-bold text-lg tracking-wider">
                        LUX<span className="text-primary font-light">CHEF</span><span className="text-xs ml-1 opacity-50 tracking-widest font-sans">CPT</span>
                    </span>
                </div>

                <p className="text-xs text-white/40 font-sans tracking-widest uppercase">
                    &copy; {new Date().getFullYear()} Luxury Private Chefs Cape Town.
                </p>

                <div className="flex gap-8">
                    <Link href="#">
                        <a className="text-white/40 hover:text-white transition-colors text-xs uppercase tracking-widest">Instagram</a>
                    </Link>
                    <Link href="#">
                        <a className="text-white/40 hover:text-white transition-colors text-xs uppercase tracking-widest">Privacy</a>
                    </Link>
                </div>
            </div>
        </footer>
    );
}
