import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { categories } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getAllProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.get("/api/products/category/:category", async (req, res) => {
    try {
      const category = req.params.category;
      
      if (!categories.includes(category as any)) {
        return res.status(400).json({ error: "Invalid category" });
      }

      const products = await storage.getProductsByCategory(category as any);
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch products by category" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProductById(req.params.id);
      
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }

      res.json(product);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch product" });
    }
  });

  app.get("/api/promos", async (req, res) => {
    try {
      const promos = await storage.getActivePromos();
      res.json(promos);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch promos" });
    }
  });

  app.get("/api/promos/:id", async (req, res) => {
    try {
      const promo = await storage.getPromoById(req.params.id);
      
      if (!promo) {
        return res.status(404).json({ error: "Promo not found" });
      }

      res.json(promo);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch promo" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
