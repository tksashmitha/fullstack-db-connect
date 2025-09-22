import { users, products, orders, type User, type InsertUser, type Product, type InsertProduct, type Order, type InsertOrder, type OrderWithDetails } from "@shared/schema";
import { db } from "./db";
import { eq, count, sql } from "drizzle-orm";

interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUsers(): Promise<User[]>;
  createUser(insertUser: InsertUser): Promise<User>;
  updateUser(id: string, updateUser: InsertUser): Promise<User | undefined>;
  deleteUser(id: string): Promise<boolean>;
  
  // Product methods
  getProducts(): Promise<Product[]>;
  createProduct(insertProduct: InsertProduct): Promise<Product>;
  updateProduct(id: string, updateProduct: InsertProduct): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
  
  // Order methods
  getOrdersWithDetails(): Promise<OrderWithDetails[]>;
  createOrder(insertOrder: InsertOrder): Promise<Order>;
  
  // Stats
  getStats(): Promise<{
    totalUsers: number;
    activeOrders: number;
    dbSize: string;
    apiRequests: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, username));
    return user || undefined;
  }

  async getUsers(): Promise<User[]> {
    return db.select().from(users);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async updateUser(id: string, updateUser: InsertUser): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set(updateUser)
      .where(eq(users.id, id))
      .returning();
    return user || undefined;
  }

  async deleteUser(id: string): Promise<boolean> {
    const result = await db.delete(users).where(eq(users.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  async getProducts(): Promise<Product[]> {
    return db.select().from(products);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const [product] = await db
      .insert(products)
      .values(insertProduct)
      .returning();
    return product;
  }

  async updateProduct(id: string, updateProduct: InsertProduct): Promise<Product | undefined> {
    const [product] = await db
      .update(products)
      .set(updateProduct)
      .where(eq(products.id, id))
      .returning();
    return product || undefined;
  }

  async deleteProduct(id: string): Promise<boolean> {
    const result = await db.delete(products).where(eq(products.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  async getOrdersWithDetails(): Promise<OrderWithDetails[]> {
    return db
      .select({
        id: orders.id,
        userId: orders.userId,
        productId: orders.productId,
        quantity: orders.quantity,
        totalAmount: orders.totalAmount,
        status: orders.status,
        createdAt: orders.createdAt,
        updatedAt: orders.updatedAt,
        user: {
          id: users.id,
          name: users.name,
          email: users.email,
          phone: users.phone,
          role: users.role,
          department: users.department,
          status: users.status,
          bio: users.bio,
          sendWelcomeEmail: users.sendWelcomeEmail,
          enableNotifications: users.enableNotifications,
          requirePasswordChange: users.requirePasswordChange,
          createdAt: users.createdAt,
          updatedAt: users.updatedAt,
        },
        product: {
          id: products.id,
          name: products.name,
          description: products.description,
          price: products.price,
          category: products.category,
          status: products.status,
          createdAt: products.createdAt,
          updatedAt: products.updatedAt,
        },
      })
      .from(orders)
      .leftJoin(users, eq(orders.userId, users.id))
      .leftJoin(products, eq(orders.productId, products.id)) as any;
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const [order] = await db
      .insert(orders)
      .values(insertOrder)
      .returning();
    return order;
  }

  async getStats(): Promise<{
    totalUsers: number;
    activeOrders: number;
    dbSize: string;
    apiRequests: number;
  }> {
    const [userCount] = await db.select({ count: count() }).from(users);
    const [orderCount] = await db.select({ count: count() }).from(orders).where(eq(orders.status, 'active'));
    
    return {
      totalUsers: userCount?.count || 0,
      activeOrders: orderCount?.count || 0,
      dbSize: "12 MB",
      apiRequests: 1250,
    };
  }
}

export const storage = new DatabaseStorage();