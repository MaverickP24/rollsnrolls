import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { MenuCard } from "@/components/MenuCard";
import { Footer } from "@/components/Footer";
import { useMenu } from "@/hooks/use-menu";
import { Loader2, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import type { MenuItem } from "@shared/schema";

export default function Home() {
  const { data: menuItems, isLoading, error } = useMenu();

  // Mock data to ensure the UI looks great even if DB is empty initially
  const mockItems: MenuItem[] = [
    {
      id: 1,
      name: "Chicken Kathi Roll",
      description: "Juicy marinated chicken chunks wrapped in a flaky paratha with onions and mint sauce.",
      price: 899,
      category: "Rolls",
      imageUrl: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=800&auto=format&fit=crop", /* Food wrap */
      isPopular: true
    },
    {
      id: 2,
      name: "Paneer Tikka Roll",
      description: "Spiced cottage cheese cubes grilled to perfection and rolled with fresh veggies.",
      price: 799,
      category: "Rolls",
      imageUrl: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=800&auto=format&fit=crop", /* Indian curry/wrap vibe */
      isPopular: false
    },
    {
      id: 3,
      name: "Masala Chai",
      description: "Traditional Indian spiced tea brewed with ginger and cardamom.",
      price: 399,
      category: "Beverages",
      imageUrl: "https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?q=80&w=800&auto=format&fit=crop", /* Chai */
      isPopular: true
    },
    {
      id: 4,
      name: "Spicy Aloo Burger",
      description: "Crispy potato patty topped with spicy chutney and onions in a soft bun.",
      price: 599,
      category: "Burgers",
      imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop", /* Burger */
      isPopular: false
    },
  ];

  const displayItems = (menuItems && menuItems.length > 0) ? menuItems : mockItems;

  const categories = ["Rolls", "Burgers", "Beverages"];

  return (
    <div className="min-h-screen bg-background font-body text-foreground selection:bg-primary selection:text-white">
      <Navbar />
      
      <main>
        <Hero />

        {/* Categories Marquee (Decorative) */}
        <div className="bg-foreground text-background py-4 overflow-hidden border-y-4 border-white rotate-1 shadow-lg transform -skew-y-1 mb-20">
          <div className="flex animate-marquee whitespace-nowrap gap-12 text-2xl font-display uppercase tracking-widest">
            {Array(10).fill("🌯 Fresh Rolls • 🌶️ Spicy Sauces • 🍔 Tasty Burgers • 🥤 Cool Drinks •").map((text, i) => (
              <span key={i}>{text}</span>
            ))}
          </div>
        </div>

        {/* Menu Section */}
        <section id="menu" className="py-20 px-4 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-display text-primary mb-4 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)] text-stroke-white">
              Our Menu
            </h2>
            <p className="text-xl font-bold max-w-2xl mx-auto">
              Warning: May cause extreme happiness and addiction. Proceed with appetite.
            </p>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="w-12 h-12 animate-spin text-primary" />
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center h-64 text-destructive">
              <AlertCircle className="w-12 h-12 mb-4" />
              <p className="text-xl font-bold">Oops! Failed to load the menu.</p>
            </div>
          ) : (
            <div className="space-y-20">
              {categories.map((category) => {
                const categoryItems = displayItems.filter(item => item.category === category);
                if (categoryItems.length === 0) return null;

                return (
                  <div key={category}>
                    <div className="flex items-center gap-4 mb-8">
                      <h3 className="text-4xl font-display text-foreground">{category}</h3>
                      <div className="h-1 bg-foreground flex-grow rounded-full opacity-20"></div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {categoryItems.map((item, index) => (
                        <MenuCard key={item.id} item={item} index={index} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Promo Section */}
        <section className="py-24 bg-secondary text-secondary-foreground relative overflow-hidden border-y-8 border-white">
           <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
           
           <div className="max-w-4xl mx-auto text-center relative z-10 px-4">
             <motion.div
               initial={{ scale: 0.9, opacity: 0 }}
               whileInView={{ scale: 1, opacity: 1 }}
               transition={{ duration: 0.5 }}
             >
               <h2 className="text-5xl md:text-7xl font-display mb-8 text-primary drop-shadow-[4px_4px_0px_white]">
                 Hungry Yet?
               </h2>
               <p className="text-2xl md:text-3xl font-bold mb-10 leading-relaxed">
                 Don't let your cravings wait. Order now and get 20% off your first roll with code <span className="bg-primary text-white px-2 py-1 rounded rotate-2 inline-block shadow-lg">YUMMY20</span>
               </p>
               <button className="bg-background text-foreground text-xl font-bold px-10 py-5 rounded-full border-4 border-white shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all">
                 Grab the Offer
               </button>
             </motion.div>
           </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
