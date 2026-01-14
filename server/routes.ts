import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  const existingItems = await storage.getMenuItems();
  if (existingItems.length === 0) {
    const items = [
      // Veg Rolls
      { name: "Aloo Roll", price: 60, category: "Veg Roll" },
      { name: "Aloo Cheese", price: 80, category: "Veg Roll" },
      { name: "Aloo Tikki Roll", price: 70, category: "Veg Roll" },
      { name: "Veggie Roll", price: 70, category: "Veg Roll" },
      { name: "Paneer Roll", price: 100, category: "Veg Roll" },
      { name: "Paneer Bhurji", price: 110, category: "Veg Roll" },
      { name: "Paneer Butter", price: 120, category: "Veg Roll" },
      { name: "Paneer Malai", price: 130, category: "Veg Roll" },
      { name: "Chilli Paneer", price: 120, category: "Veg Roll" },
      { name: "Peri-peri Paneer", price: 120, category: "Veg Roll" },
      { name: "Kashmiri Paneer", price: 110, category: "Veg Roll" },
      { name: "Lemon Paneer", price: 120, category: "Veg Roll" },
      { name: "Cheese Paneer", price: 130, category: "Veg Roll" },
      { name: "Tandoori Paneer", price: 130, category: "Veg Roll" },
      { name: "Soya Chap", price: 100, category: "Veg Roll" },
      { name: "Malai Chap Roll", price: 120, category: "Veg Roll" },
      { name: "Lemon Chap Roll", price: 110, category: "Veg Roll" },
      { name: "Afgani Chap Roll", price: 120, category: "Veg Roll" },
      { name: "Cheese Corn Roll", price: 100, category: "Veg Roll" },
      { name: "Pizza Roll", price: 120, category: "Veg Roll" },
      { name: "Makhni Paneer Roll", price: 130, category: "Veg Roll" },
      { name: "Achari Paneer Roll", price: 130, category: "Veg Roll" },
      { name: "Garlic Paneer Roll", price: 120, category: "Veg Roll" },
      { name: "Makhni Chap Roll", price: 120, category: "Veg Roll" },

      // Egg Rolls
      { name: "D Egg Roll", price: 70, category: "Egg Roll" },
      { name: "Triple Egg", price: 80, category: "Egg Roll" },
      { name: "D Egg Aloo", price: 80, category: "Egg Roll" },
      { name: "D Egg Veggie", price: 90, category: "Egg Roll" },
      { name: "D Egg Paneer", price: 120, category: "Egg Roll" },
      { name: "D Egg Paneer Bhurji", price: 130, category: "Egg Roll" },
      { name: "D Egg Paneer Butter", price: 140, category: "Egg Roll" },
      { name: "D Egg Paneer Malai", price: 150, category: "Egg Roll" },
      { name: "D Egg Chilli Paneer", price: 140, category: "Egg Roll" },
      { name: "D Egg Peri-peri Paneer", price: 140, category: "Egg Roll" },
      { name: "D Egg Kashmiri Paneer", price: 140, category: "Egg Roll" },
      { name: "D Egg Lemon Paneer", price: 140, category: "Egg Roll" },
      { name: "D Egg Cheese Paneer", price: 150, category: "Egg Roll" },
      { name: "D Egg Tandoori Paneer", price: 150, category: "Egg Roll" },
      { name: "D Egg Soya Chap", price: 120, category: "Egg Roll" },
      { name: "D Egg Masala Chap", price: 130, category: "Egg Roll" },
      { name: "D Egg Malai Chap", price: 140, category: "Egg Roll" },
      { name: "D Egg Lemon Chap", price: 140, category: "Egg Roll" },
      { name: "D Egg Garlic Chap", price: 140, category: "Egg Roll" },
      { name: "D Egg Makhni Chap", price: 140, category: "Egg Roll" },
      { name: "D Egg Achari Chap", price: 140, category: "Egg Roll" },
      { name: "D Egg Makhni Paneer", price: 150, category: "Egg Roll" },
      { name: "D Egg Achari Paneer", price: 150, category: "Egg Roll" },
      { name: "D Egg Garlic Paneer", price: 150, category: "Egg Roll" },

      // Burgers
      { name: "Aloo tikki burger", price: 50, category: "Burger" },
      { name: "Veg burger", price: 60, category: "Burger" },
      { name: "Paneer burger", price: 80, category: "Burger" },
      { name: "Cheese burger", price: 80, category: "Burger" },
      { name: "Supreme burger", price: 80, category: "Burger" },

      // Cold Coffee & More
      { name: "Creamy Cold Coffee", price: 100, category: "Cold Coffee & More" },
      { name: "Hazelnut Cold Coffee", price: 110, category: "Cold Coffee & More" },
      { name: "Caramel Coffee", price: 110, category: "Cold Coffee & More" },
      { name: "Irish Cold Coffee", price: 110, category: "Cold Coffee & More" },
      { name: "Butterscotch Coffee", price: 110, category: "Cold Coffee & More" },
      { name: "Vanilla Cold Coffee", price: 110, category: "Cold Coffee & More" },
      { name: "Blueberry Cold Coffee", price: 110, category: "Cold Coffee & More" },
      { name: "Choco Chips Add", price: 10, category: "Cold Coffee & More" },
      { name: "Virgin Mojito", price: 80, category: "Cold Coffee & More" },
      { name: "Watermelon Mojito", price: 90, category: "Cold Coffee & More" },
      { name: "Green Apple Mojito", price: 90, category: "Cold Coffee & More" },
      { name: "Blueberry Mojito", price: 90, category: "Cold Coffee & More" },
      { name: "Pineapple Mojito", price: 90, category: "Cold Coffee & More" },
    ];

    for (const item of items) {
      await storage.createMenuItem({
        ...item,
        description: `Delicious ${item.name} prepared fresh with authentic ingredients.`,
        imageUrl: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&q=80",
        isPopular: false
      });
    }
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed data on startup
  seedDatabase().catch(console.error);

  app.get(api.menu.list.path, async (req, res) => {
    const items = await storage.getMenuItems();
    res.json(items);
  });

  app.get(api.menu.get.path, async (req, res) => {
    const item = await storage.getMenuItem(Number(req.params.id));
    if (!item) {
      return res.status(404).json({ message: 'Menu item not found' });
    }
    res.json(item);
  });

  return httpServer;
}
