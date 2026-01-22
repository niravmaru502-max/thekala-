
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Analytics, Order } from '../../types';

interface AdminDashboardProps {
  analytics: Analytics;
  recentOrders: Order[];
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ analytics, recentOrders }) => {
  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#111] p-6 rounded-xl border border-white/10">
          <p className="text-gray-500 text-sm uppercase tracking-wider mb-1">Total Revenue</p>
          <h3 className="text-3xl font-bold">₹{analytics.totalSales.toLocaleString()}</h3>
          <p className="text-green-500 text-xs mt-2 font-medium">
            <i className="fas fa-arrow-up mr-1"></i> +12.5% from last month
          </p>
        </div>
        <div className="bg-[#111] p-6 rounded-xl border border-white/10">
          <p className="text-gray-500 text-sm uppercase tracking-wider mb-1">Total Orders</p>
          <h3 className="text-3xl font-bold">{analytics.totalOrders}</h3>
          <p className="text-green-500 text-xs mt-2 font-medium">
            <i className="fas fa-arrow-up mr-1"></i> +5.2% from last month
          </p>
        </div>
        <div className="bg-[#111] p-6 rounded-xl border border-white/10">
          <p className="text-gray-500 text-sm uppercase tracking-wider mb-1">Customers</p>
          <h3 className="text-3xl font-bold">{analytics.totalCustomers}</h3>
          <p className="text-blue-500 text-xs mt-2 font-medium">
            <i className="fas fa-user-friends mr-1"></i> 14 new today
          </p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#111] p-6 rounded-xl border border-white/10">
          <h4 className="text-lg font-bold mb-6">Revenue Overview</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analytics.revenueByDay}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="date" stroke="#666" fontSize={12} />
                <YAxis stroke="#666" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#000', border: '1px solid #333' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Line type="monotone" dataKey="revenue" stroke="#fff" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#111] p-6 rounded-xl border border-white/10">
          <h4 className="text-lg font-bold mb-6">Recent Activity</h4>
          <div className="overflow-x-auto">
            <table className="w-100 text-left text-sm">
              <thead>
                <tr className="text-gray-500 border-b border-white/10">
                  <th className="pb-3 font-medium">ID</th>
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Amount</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {recentOrders.map(order => (
                  <tr key={order.id}>
                    <td className="py-4 font-mono text-xs">{order.id}</td>
                    <td className="py-4 text-gray-400">{order.date}</td>
                    <td className="py-4 font-bold">₹{order.totalAmount}</td>
                    <td className="py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] uppercase font-bold ${
                        order.status === 'Delivered' ? 'bg-green-500/20 text-green-500' : 
                        order.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-500' : 
                        'bg-blue-500/20 text-blue-500'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
