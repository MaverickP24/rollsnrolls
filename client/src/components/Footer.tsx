import { Instagram, Facebook, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background pt-16 pb-8 border-t-8 border-primary">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand */}
          <div className="text-center md:text-left">
            <h2 className="text-4xl font-display text-primary mb-4">Rolls N Rolls</h2>
            <p className="opacity-80 font-medium max-w-xs mx-auto md:mx-0">
              Serving the authentic taste of Indian streets with a modern twist. 
              Hot, fresh, and full of flavor.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h3 className="text-xl font-bold mb-6 text-primary uppercase tracking-widest">Explore</h3>
            <ul className="space-y-4 font-bold text-lg">
              <li><a href="#" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#menu" className="hover:text-primary transition-colors">Our Menu</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#locations" className="hover:text-primary transition-colors">Locations</a></li>
            </ul>
          </div>

          {/* Social / Contact */}
          <div className="text-center md:text-right">
            <h3 className="text-xl font-bold mb-6 text-primary uppercase tracking-widest">Get Social</h3>
            <div className="flex justify-center md:justify-end gap-4 mb-6">
              <a href="#" className="bg-background text-foreground p-3 rounded-full hover:bg-primary hover:text-white transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="bg-background text-foreground p-3 rounded-full hover:bg-primary hover:text-white transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="bg-background text-foreground p-3 rounded-full hover:bg-primary hover:text-white transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
            </div>
            <p className="font-bold opacity-80">hello@rollsnrolls.com</p>
            <p className="font-bold opacity-80">+1 (555) 123-4567</p>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center font-bold opacity-60 text-sm">
          &copy; {new Date().getFullYear()} Rolls N Rolls. Designed with ❤️ and Spice.
        </div>
      </div>
    </footer>
  );
}
