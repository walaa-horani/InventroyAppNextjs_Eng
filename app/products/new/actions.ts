"use server";
import prisma from "@/lib/prisma";

export async function addProduct(formData: FormData) {
  try {
    const name = formData.get("name") as string;
    const price = Number(formData.get("price"));
    const stock = Number(formData.get("stock"));
    const quantity = Number(formData.get("quantity"));
    const userId = "user_36cRslICycfVQNxlNEXGNvdCATW";

    console.log("📥 Received form data:", { name, price, stock, quantity });

    const product = await prisma.product.create({
      data: {
        name,
        price,
        stock,
        quantity,
        userId,
      },
    });

    console.log("✅ Product saved:", product);

    

  } catch (err: any) {
    console.error("❌ SERVER ACTION ERROR:");
    console.error(err);
    throw new Error("Server failed: " + err.message);
  }
}
