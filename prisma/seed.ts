import { PrismaClient, Prisma } from "../app/generated/prisma/client";
import { PrismaPg } from '@prisma/adapter-pg'
import 'dotenv/config'

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
})

const prisma = new PrismaClient({
  adapter,
});



const dummyUserId = "user_36cRslICycfVQNxlNEXGNvdCATW"


const productNames = [
    "Wireless Mouse",
    "Mechanical Keyboard",
    "USB-C Charger",
    "Bluetooth Speaker",
    "Noise Cancelling Headphones",
    "Laptop Stand",
    "Smartwatch",
    "HD Webcam",
    "LED Desk Lamp",
    "External SSD",
    "Gaming Chair",
    "Microphone",
    "HDMI Cable",
    "Wireless Earbuds",
    "Portable Power Bank",
    "Fitness Tracker",
    "USB Hub",
    "Monitor Arm",
    "Ergonomic Mouse Pad",
    "Graphic Tablet",
    "Smart Plug",
    "Mini Projector",
    "Wi-Fi Router",
    "Tripod Stand",
    "Streaming Light"
  ];


  async function seedProducts() {


await prisma.product.createMany({
    data: productNames.map((name,i ) => ({
        userId: dummyUserId,
        name,
        price: Math.floor(Math.random() * 100) + 1,
        quantity: Math.floor(Math.random() * 100) + 1,
        stock: Math.floor(Math.random() * 100) + 1,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * (i * 5)),
    })),
})
console.log("✅ 25 products inserted successfully!");
process.exit(0);
  }

seedProducts();

