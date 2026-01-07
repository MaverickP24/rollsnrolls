import { Link } from "wouter";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";

export function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm border-b-4 border-foreground px-4 py-4 md:px-8"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl md:text-4xl font-display text-primary uppercase tracking-wider drop-shadow-sm hover:scale-105 transition-transform cursor-pointer">
          Rolls N Rolls
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 font-bold text-lg text-foreground">
          <a href="#menu" className="hover:text-primary transition-colors hover:underline decoration-4 decoration-primary underline-offset-4">Menu</a>
          <a href="#about" className="hover:text-primary transition-colors hover:underline decoration-4 decoration-primary underline-offset-4">Our Story</a>
          <a href="#contact" className="hover:text-primary transition-colors hover:underline decoration-4 decoration-primary underline-offset-4">Find Us</a>
        </div>

        {/* CTA */}
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-primary text-white font-bold px-6 py-2 rounded-full border-2 border-foreground shadow-[4px_4px_0px_0px_rgba(27,94,32,1)] hover:shadow-[2px_2px_0px_0px_rgba(27,94,32,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center gap-2"
        >
          <ShoppingBag className="w-5 h-5" />
          <span className="hidden sm:inline">Order Now</span>
        </motion.button>
      </div>
    </motion.nav>
  );
}
