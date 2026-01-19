import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import type { MenuItem } from "@shared/schema";

interface MenuCardProps {
  item: MenuItem;
  index: number;
}

export function MenuCard({ item, index }: MenuCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ 
        y: -10, 
        rotate: index % 2 === 0 ? 2 : -2,
        scale: 1.02
      }}
      className="bg-white rounded-3xl border-4 border-foreground overflow-hidden shadow-[8px_8px_0px_0px_rgba(27,94,32,1)] hover:shadow-[12px_12px_0px_0px_#D32F2F] transition-all duration-300 flex flex-col h-full relative"
    >
      {item.isPopular && (
        <div className="absolute top-4 right-4 z-10 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full border-2 border-foreground shadow-sm transform rotate-3">
          POPULAR
        </div>
      )}

      <div className="h-48 overflow-hidden border-b-4 border-foreground relative group">
        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
        <img 
          src={item.imageUrl} 
          alt={item.name} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-2xl font-display text-foreground leading-tight">{item.name}</h3>
          <span className="font-bold text-xl text-primary bg-primary/10 px-2 py-1 rounded-lg border-2 border-transparent">
            ₹{(item.price / 100).toFixed(0)}
          </span>
        </div>
        
        <p className="text-foreground/70 font-medium text-sm mb-6 line-clamp-2 flex-grow">
          {item.description}
        </p>

        <button 
          className="w-full bg-foreground text-background font-bold py-3 rounded-xl border-2 border-foreground hover:bg-primary hover:text-white hover:border-primary transition-colors flex items-center justify-center gap-2 group"
          onClick={() => alert(`Added ${item.name} to cart!`)}
        >
          <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
          Add to Order
        </button>
      </div>
    </motion.div>
  );
}
