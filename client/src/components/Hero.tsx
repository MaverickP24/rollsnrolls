import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <div className="z-10 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block bg-primary text-white font-bold px-4 py-1 rounded-full mb-4 border-2 border-foreground rotate-[-2deg]">
              🔥 Authentic Street Taste
            </span>
            <h1 className="text-6xl md:text-8xl font-display text-foreground leading-[0.9] mb-6 drop-shadow-sm">
              The Real <br/>
              <span className="text-primary text-stroke-white relative inline-block">
                Taste of
                <motion.svg 
                  className="absolute -bottom-4 left-0 w-full h-4 text-foreground"
                  viewBox="0 0 100 10" 
                  preserveAspectRatio="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.5, duration: 1 }}
                >
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" />
                </motion.svg>
              </span>
              <br/> Kathi Rolls
            </h1>
            <p className="text-xl md:text-2xl font-bold text-foreground/80 mb-8 max-w-lg mx-auto lg:mx-0">
              Straight from the streets of India to your plate. Spicy, tangy, and rolled to perfection.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <motion.a 
                href="#menu"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-foreground text-background text-xl font-bold px-8 py-4 rounded-full border-2 border-foreground shadow-[6px_6px_0px_0px_#D32F2F] hover:shadow-none hover:translate-x-[6px] hover:translate-y-[6px] transition-all flex items-center gap-3"
              >
                Order Now <ArrowRight />
              </motion.a>
              <motion.button 
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="text-foreground font-bold text-lg underline decoration-2 underline-offset-4"
              >
                View Menu
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Hero Image / Visuals */}
        <div className="relative flex justify-center lg:justify-end">
          <motion.div
            initial={{ scale: 0.8, opacity: 0, rotate: 10 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 w-[300px] h-[300px] md:w-[500px] md:h-[500px]"
          >
            {/* Abstract Background blob */}
            <div className="absolute inset-0 bg-primary rounded-full blur-3xl opacity-20 animate-pulse"></div>
            
            {/* Main Image */}
            <div className="relative w-full h-full rounded-full border-8 border-foreground overflow-hidden shadow-2xl bg-white group">
              {/* Unsplash image of a delicious wrap/roll */}
              <img 
                src="https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=1000&auto=format&fit=crop" 
                alt="Delicious Kathi Roll" 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              
              {/* Sticker Overlay */}
              <motion.div 
                animate={{ rotate: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute top-10 right-10 bg-yellow-300 text-foreground font-display text-2xl p-4 rounded-full border-4 border-foreground shadow-lg transform rotate-12"
              >
                Must Try!
              </motion.div>
            </div>

            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-10 -left-10 bg-white p-2 rounded-xl border-4 border-foreground shadow-[4px_4px_0px_0px_rgba(27,94,32,1)]"
            >
              <span className="text-4xl">🌯</span>
            </motion.div>
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
              className="absolute top-0 -right-5 bg-white p-2 rounded-xl border-4 border-foreground shadow-[4px_4px_0px_0px_rgba(27,94,32,1)]"
            >
              <span className="text-4xl">🌶️</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
