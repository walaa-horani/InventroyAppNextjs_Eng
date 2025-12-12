import prisma from '@/lib/prisma';
import React from 'react'
import ProductsTable from '../(components)/ProductsTable';

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <ProductsTable products={products} />
    </div>
  )
}

