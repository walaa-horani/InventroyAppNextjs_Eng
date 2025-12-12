import prisma from "@/lib/prisma";
import { Boxes, DollarSign, Package } from "lucide-react";
import { startOfWeek, format } from "date-fns";
import WeeklyArrivalsChart from "./WeeklyArrivalsChart";

async function getWeeklyArrivals(){
  const products = await prisma.product.findMany({
    select: { createdAt: true },
  });

  const weeklyMap: Record<string, number> = {};

  products.forEach((p)=> {
    const weekStart = format(startOfWeek(p.createdAt), "MM/dd")

    weeklyMap[weekStart] = (weeklyMap[weekStart] || 0) + 1;
  })
    return Object.entries(weeklyMap).map(([week, count])=> ({
      week,
     count,
    }))

    // [
    //   { week: "01/01", count: 5 },
    //   { week: "01/08", count: 12 },
    //   { week: "01/15", count: 7 }
    // ]

   

}





export default async function DashboardPage() {

    const totalProducts = await prisma.product.count();
    const totalStock = await prisma.product.aggregate({
        _sum: { stock: true }

      });

      const totalValue = await prisma.product.aggregate({
        _sum: { price: true }
      });
      
      const weeklyArrivals= await getWeeklyArrivals()
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Manage your inventory </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

      <DashboardCard
          title="Total Products"
          value={totalProducts}
          icon={<Package className="w-6 h-6 text-primary" />}
          bgColor="bg-blue-50"
          textColor="text-blue-500"
          iconBg="bg-blue-500"
        />

        <DashboardCard
          title="Total Stock"
          value={totalStock._sum.stock || 0}
          icon={<Boxes className="w-6 h-6 text-primary" />}
          bgColor="bg-green-50"
          textColor="text-green-600"
          iconBg="bg-green-600"
        />

        <DashboardCard
          title="Inventory Value"
          value={`$${totalValue._sum.price || 0}`}
          icon={<DollarSign className="w-6 h-6 text-primary" />}
          bgColor="bg-yellow-50"
          textColor="text-yellow-500"
          iconBg="bg-yellow-500"
        />

      </div>
      <WeeklyArrivalsChart data={weeklyArrivals} />
    </div>
  )
}


function DashboardCard({
    title,
    value,
    icon,
    bgColor,
    iconBg,
    textColor,
}: {
    title: string;
    value: number | string;
    icon: React.ReactNode;   
    bgColor: string;
  iconBg: string;
  textColor: string;
}) {

    return (
        <div className={`flex items-center justify-between p-6 rounded-xl border ${bgColor}  shadow-sm hover:shadow-md transition`}>
          <div>
          <p className={`text-md font-bold  ${textColor}`}>{title}</p>
          <p className={`text-3xl font-bold mt-1 ${textColor}`}>{value}</p>
          </div>
    
          <div className={`p-3 rounded-full ${iconBg}`}>
            {icon}
          </div>

          
        </div>

        
      );
}