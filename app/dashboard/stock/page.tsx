import prisma from '@/lib/prisma';
import React from 'react'
import StockLevelsList from '../(components)/StockLevelsList';
import StockPercentageChart from '../(components)/StockPercentageChart';

export default async function Stock() {
    const products = await prisma.product.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        select: { id: true, name: true, stock: true },
      });

      // Fetch ALL products to calculate stock percentage
  const allProducts = await prisma.product.findMany({
    select: { stock: true , quantity: true },
  }); 
  const totalStock = allProducts.reduce((sum,p)=> sum + p.stock, 0)

  const totalQuantity = allProducts.reduce((sum, p) => sum + p.quantity, 0);

const stockPercentage = Math.round((totalStock / totalQuantity) * 100);

  const high = allProducts.filter((p) => p.stock > 10).length;
  const medium = allProducts.filter((p) => p.stock >= 5 && p.stock <= 10).length;
  const low = allProducts.filter((p) => p.stock < 5).length;


  const stockBreakdown = [
    { label: "In Stock", value: stockPercentage, color: "#a855f7" },
    { label: "Out of Stock", value: 100 - stockPercentage, color: "#e5e7eb" },
  ];
  
  return (
    <div className="p-6 space-y-10">
    <div className="bg-white rounded-xl p-6 shadow-md">
      <h2 className="text-2xl font-bold text-purple-600 mb-4">Stock Levels</h2>
      <StockLevelsList products={products} />
    </div>

    <div className="bg-white rounded-xl p-6 shadow-md">
      <h2 className="text-2xl font-bold text-purple-600 mb-4">Stock Percentage</h2>
      <StockPercentageChart data={stockBreakdown}   overall={stockPercentage} />
    </div>
  </div>
  )
}

