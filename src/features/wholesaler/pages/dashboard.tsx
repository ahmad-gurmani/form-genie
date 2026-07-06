import { useState, useEffect } from "react"

// Sample data for the wholesaler dashboard
const dashboardData = {
  totalProducts: 78,
  totalOrders: 35,
  totalRevenue: 8750.45,
  lowStockProducts: 12,
  recentOrders: [
    { id: "ORD-201", customer: "ABC Retail", amount: 1250.99, status: "delivered", date: "2023-04-10" },
    { id: "ORD-202", customer: "XYZ Stores", amount: 890.5, status: "processing", date: "2023-04-09" },
    { id: "ORD-203", customer: "Mega Mart", amount: 2450.0, status: "shipped", date: "2023-04-08" },
  ],
}

export default function WholesalerDashboardPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState(dashboardData)

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-t-2 border-blue-500"></div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">Wholesaler Dashboard</h1>

      {/* Stats cards */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg bg-white p-6 shadow-sm">
          <div className="text-sm font-medium text-gray-500">Total Products</div>
          <div className="mt-2 text-3xl font-bold">{data.totalProducts}</div>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-sm">
          <div className="text-sm font-medium text-gray-500">Total Orders</div>
          <div className="mt-2 text-3xl font-bold">{data.totalOrders}</div>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-sm">
          <div className="text-sm font-medium text-gray-500">Total Revenue</div>
          <div className="mt-2 text-3xl font-bold">${data.totalRevenue.toLocaleString()}</div>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-sm">
          <div className="text-sm font-medium text-gray-500">Low Stock Products</div>
          <div className="mt-2 text-3xl font-bold">{data.lowStockProducts}</div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <button className="rounded-lg bg-blue-600 px-4 py-3 text-center font-medium text-white hover:bg-blue-700">
          Manage Products
        </button>
        <button className="rounded-lg bg-green-600 px-4 py-3 text-center font-medium text-white hover:bg-green-700">
          View Orders
        </button>
        <button className="rounded-lg bg-purple-600 px-4 py-3 text-center font-medium text-white hover:bg-purple-700">
          Manage Inventory
        </button>
        <button className="rounded-lg bg-gray-600 px-4 py-3 text-center font-medium text-white hover:bg-gray-700">
          Account Settings
        </button>
      </div>

      {/* Recent orders */}
      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-medium">Recent Orders</h2>
        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="border-b text-left text-sm font-medium text-gray-500">
                <th className="pb-3 pr-4">Order ID</th>
                <th className="pb-3 pr-4">Customer</th>
                <th className="pb-3 pr-4">Amount</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3 pr-4">Date</th>
                <th className="pb-3 pr-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.recentOrders.map((order) => (
                <tr key={order.id} className="border-b text-sm">
                  <td className="py-3 pr-4 font-medium">{order.id}</td>
                  <td className="py-3 pr-4">{order.customer}</td>
                  <td className="py-3 pr-4">${order.amount.toFixed(2)}</td>
                  <td className="py-3 pr-4">
                    <span
                      className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
                        order.status === "delivered"
                          ? "bg-green-100 text-green-800"
                          : order.status === "processing"
                            ? "bg-blue-100 text-blue-800"
                            : order.status === "shipped"
                              ? "bg-purple-100 text-purple-800"
                              : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4">{order.date}</td>
                  <td className="py-3 pr-4">
                    <button className="rounded bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700 hover:bg-gray-200">
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 text-right">
          <a href="/wholesaler/orders" className="text-sm font-medium text-blue-600 hover:text-blue-500">
            View all orders →
          </a>
        </div>
      </div>
    </div>
  )
}
