import { Package, ShoppingCart, Clock, CheckCircle, XCircle, TrendingUp } from "lucide-react";

// Mock data for orders (you can replace this with actual database queries)
const orders = [
  {
    id: "ORD-001",
    customer: "John Doe",
    product: "Laptop Pro 15",
    quantity: 2,
    total: 2599.98,
    status: "completed",
    date: "2024-12-08",
  },
  {
    id: "ORD-002",
    customer: "Jane Smith",
    product: "Wireless Mouse",
    quantity: 5,
    total: 149.95,
    status: "pending",
    date: "2024-12-09",
  },
  {
    id: "ORD-003",
    customer: "Bob Johnson",
    product: "Mechanical Keyboard",
    quantity: 1,
    total: 129.99,
    status: "processing",
    date: "2024-12-10",
  },
  {
    id: "ORD-004",
    customer: "Alice Williams",
    product: "USB-C Hub",
    quantity: 3,
    total: 89.97,
    status: "completed",
    date: "2024-12-10",
  },
  {
    id: "ORD-005",
    customer: "Charlie Brown",
    product: "Monitor 27 inch",
    quantity: 1,
    total: 399.99,
    status: "cancelled",
    date: "2024-12-11",
  },
];

// Calculate statistics
const totalOrders = orders.length;
const completedOrders = orders.filter(o => o.status === "completed").length;
const pendingOrders = orders.filter(o => o.status === "pending").length;
const totalRevenue = orders
  .filter(o => o.status === "completed")
  .reduce((sum, order) => sum + order.total, 0);

export default function OrdersPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Orders Management</h1>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2">
          <ShoppingCart className="w-4 h-4" />
          New Order
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Orders"
          value={totalOrders}
          icon={<Package className="w-6 h-6" />}
          bgColor="bg-blue-50"
          iconBg="bg-blue-500"
          textColor="text-blue-600"
        />
        <StatCard
          title="Completed"
          value={completedOrders}
          icon={<CheckCircle className="w-6 h-6" />}
          bgColor="bg-green-50"
          iconBg="bg-green-500"
          textColor="text-green-600"
        />
        <StatCard
          title="Pending"
          value={pendingOrders}
          icon={<Clock className="w-6 h-6" />}
          bgColor="bg-yellow-50"
          iconBg="bg-yellow-500"
          textColor="text-yellow-600"
        />
        <StatCard
          title="Revenue"
          value={`$${totalRevenue.toFixed(2)}`}
          icon={<TrendingUp className="w-6 h-6" />}
          bgColor="bg-purple-50"
          iconBg="bg-purple-500"
          textColor="text-purple-600"
        />
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Recent Orders</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Order ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Quantity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {order.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {order.customer}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {order.product}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {order.quantity}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                    ${order.total.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {order.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button className="text-blue-600 hover:text-blue-800 font-medium">
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Stat Card Component
function StatCard({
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
    <div className={`${bgColor} rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition p-6`}>
      <div className="flex items-center justify-between">
        <div>
          <p className={`text-sm font-medium ${textColor}`}>{title}</p>
          <p className={`text-3xl font-bold mt-2 ${textColor}`}>{value}</p>
        </div>
        <div className={`${iconBg} p-3 rounded-full text-white`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

// Status Badge Component
function StatusBadge({ status }: { status: string }) {
  const statusConfig = {
    completed: {
      bg: "bg-green-100",
      text: "text-green-800",
      label: "Completed",
      icon: <CheckCircle className="w-4 h-4" />,
    },
    pending: {
      bg: "bg-yellow-100",
      text: "text-yellow-800",
      label: "Pending",
      icon: <Clock className="w-4 h-4" />,
    },
    processing: {
      bg: "bg-blue-100",
      text: "text-blue-800",
      label: "Processing",
      icon: <Package className="w-4 h-4" />,
    },
    cancelled: {
      bg: "bg-red-100",
      text: "text-red-800",
      label: "Cancelled",
      icon: <XCircle className="w-4 h-4" />,
    },
  };

  const config = statusConfig[status as keyof typeof statusConfig];

  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
      {config.icon}
      {config.label}
    </span>
  );
}
