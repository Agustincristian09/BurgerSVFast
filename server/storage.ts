import { type Product, type InsertProduct, type Promo, type InsertPromo, type Category } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllProducts(): Promise<Product[]>;
  getProductsByCategory(category: Category): Promise<Product[]>;
  getProductById(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  getAllPromos(): Promise<Promo[]>;
  getActivePromos(): Promise<Promo[]>;
  getPromoById(id: string): Promise<Promo | undefined>;
  createPromo(promo: InsertPromo): Promise<Promo>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private promos: Map<string, Promo>;

  constructor() {
    this.products = new Map();
    this.promos = new Map();
    this.seedData();
  }

  private seedData() {
    const productData: InsertProduct[] = [
      { name: "Pollo Entero", description: "Pollo a la parrilla dorado y jugoso", price: 3200, category: "Pollos", image: "hero_rotisserie_chicken_image.png", available: true },
      { name: "Medio Pollo", description: "Porción generosa con guarnición", price: 1800, category: "Pollos", image: "hero_rotisserie_chicken_image.png", available: true },
      { name: "Cuarto de Pollo", description: "Con papas fritas o ensalada", price: 1200, category: "Pollos", image: "hero_rotisserie_chicken_image.png", available: true },
      
      { name: "Tarta de Jamón y Queso", description: "Masa casera, relleno abundante", price: 1500, category: "Tartas", image: "tarta_product_photo.png", available: true },
      { name: "Tarta de Verdura", description: "Acelga, cebolla y huevo", price: 1400, category: "Tartas", image: "tarta_product_photo.png", available: true },
      { name: "Tarta de Carne", description: "Carne picada condimentada", price: 1600, category: "Tartas", image: "tarta_product_photo.png", available: true },
      
      { name: "Ravioles", description: "Caseros con salsa a elección", price: 1800, category: "Pastas", image: "pasta_dish_product_photo.png", available: true },
      { name: "Ñoquis", description: "Con salsa bolognesa o tuco", price: 1600, category: "Pastas", image: "pasta_dish_product_photo.png", available: true },
      { name: "Tallarines", description: "Al huevo, con salsa", price: 1500, category: "Pastas", image: "pasta_dish_product_photo.png", available: true },
      
      { name: "Papas Fritas", description: "Crujientes y doradas", price: 800, category: "Guarniciones", image: "french_fries_side_dish.png", available: true },
      { name: "Ensalada Mixta", description: "Lechuga, tomate, cebolla", price: 700, category: "Guarniciones", image: "salad_side_dish_photo.png", available: true },
      { name: "Puré de Papa", description: "Cremoso y casero", price: 600, category: "Guarniciones", image: "french_fries_side_dish.png", available: true },
      
      { name: "Gaseosa 2L", description: "Coca Cola, Sprite, Fanta", price: 900, category: "Bebidas", image: "beverage_product_photo.png", available: true },
      { name: "Gaseosa 1.5L", description: "Variedades disponibles", price: 700, category: "Bebidas", image: "beverage_product_photo.png", available: true },
      { name: "Agua Mineral", description: "Con o sin gas", price: 500, category: "Bebidas", image: "beverage_product_photo.png", available: true },
      
      { name: "Flan con Dulce de Leche", description: "Casero y cremoso", price: 800, category: "Postres", image: "flan_dessert_photo.png", available: true },
      { name: "Flan con Crema", description: "Suave y delicioso", price: 750, category: "Postres", image: "flan_dessert_photo.png", available: true },
      { name: "Postre del Día", description: "Consultá disponibilidad", price: 700, category: "Postres", image: "flan_dessert_photo.png", available: true },
    ];

    productData.forEach(product => {
      const id = randomUUID();
      this.products.set(id, { ...product, id });
    });

    const promoData: InsertPromo[] = [
      {
        title: "Combo Familiar",
        description: "Pollo entero + papas fritas grandes + ensalada + 2L gaseosa",
        price: 4500,
        originalPrice: 5200,
        image: "family_combo_promotion.png",
        active: true,
      },
      {
        title: "Promo Mediodia",
        description: "Media docena de empanadas + ensalada + bebida",
        price: 2800,
        originalPrice: 3400,
        image: "family_combo_promotion.png",
        active: true,
      },
      {
        title: "Combo Tartas",
        description: "Porción de tarta + ensalada + postre del día",
        price: 2200,
        originalPrice: 2800,
        image: "family_combo_promotion.png",
        active: true,
      },
      {
        title: "Promo Pasta",
        description: "Porción de pasta + pan casero + flan con dulce de leche",
        price: 2600,
        originalPrice: 3200,
        image: "family_combo_promotion.png",
        active: true,
      },
    ];

    promoData.forEach(promo => {
      const id = randomUUID();
      this.promos.set(id, { ...promo, id });
    });
  }

  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProductsByCategory(category: Category): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      (product) => product.category === category && product.available
    );
  }

  async getProductById(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { ...insertProduct, id };
    this.products.set(id, product);
    return product;
  }

  async getAllPromos(): Promise<Promo[]> {
    return Array.from(this.promos.values());
  }

  async getActivePromos(): Promise<Promo[]> {
    return Array.from(this.promos.values()).filter((promo) => promo.active);
  }

  async getPromoById(id: string): Promise<Promo | undefined> {
    return this.promos.get(id);
  }

  async createPromo(insertPromo: InsertPromo): Promise<Promo> {
    const id = randomUUID();
    const promo: Promo = { ...insertPromo, id };
    this.promos.set(id, promo);
    return promo;
  }
}

export const storage = new MemStorage();
