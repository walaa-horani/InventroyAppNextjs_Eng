import prisma from '@/lib/prisma';

async function countProducts() {
  try {
    const totalProducts = await prisma.product.count();
    const totalStock = await prisma.product.aggregate({
      _sum: { stock: true }
    });
    const totalValue = await prisma.product.aggregate({
      _sum: { price: true }
    });

    console.log('=== INVENTORY STATS ===');
    console.log(`Total Products: ${totalProducts}`);
    console.log(`Total Stock: ${totalStock._sum.stock || 0}`);
    console.log(`Inventory Value: $${totalValue._sum.price || 0}`);
    console.log('=====================');

    return {
      totalProducts,
      totalStock: totalStock._sum.stock || 0,
      totalValue: totalValue._sum.price || 0
    };
  } catch (error) {
    console.error('Error counting products:', error);
    throw error;
  }
}

countProducts()
  .then(() => process.exit(0))
  .catch(() => process.exit(1));
