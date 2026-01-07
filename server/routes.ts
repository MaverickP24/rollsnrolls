import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  const existingItems = await storage.getMenuItems();
  if (existingItems.length === 0) {
    await storage.createMenuItem({
      name: "Classic Chicken Kathi Roll",
      description: "Juicy chicken chunks marinated in spices, wrapped in a flaky paratha.",
      price: 150,
      category: "Rolls",
      imageUrl: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&q=80",
      isPopular: true
    });
    await storage.createMenuItem({
      name: "Paneer Tikka Roll",
      description: "Spicy paneer tikka with onions and mint chutney in a soft roll.",
      price: 130,
      category: "Rolls",
      imageUrl: "https://images.unsplash.com/photo-1606491956689-2ea28c674675?w=800&q=80",
      isPopular: true
    });
    await storage.createMenuItem({
      name: "Spicy Aloo Tikki Burger",
      description: "Crispy potato patty with spicy sauces and fresh veggies.",
      price: 90,
      category: "Burgers",
      imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
      isPopular: false
    });
    await storage.createMenuItem({
      name: "Masala Cold Coffee",
      description: "Chilled coffee with a desi twist of chocolate and spices.",
      price: 120,
      category: "Beverages",
      imageUrl: "https://images.unsplash.com/photo-1517701604599-bb29b5dd7359?w=800&q=80",
      isPopular: true
    });
    await storage.createMenuItem({
      name: "Virgin Mojito",
      description: "Refreshing mint and lemon drink to cool you down.",
      price: 100,
      category: "Beverages",
      imageUrl: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800&q=80",
      isPopular: false
    });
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
