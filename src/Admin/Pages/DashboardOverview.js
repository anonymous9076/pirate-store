import React from 'react';
import StatCard from '../Components/StatCard';
import { ShoppingCart, Users, Package, Wallet, TrendingUp, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const DashboardOverview = () => {
    const stats = [
        { title: 'Total Sales', value: '₹42,500', icon: Wallet, color: 'bg-indigo-500', trend: 12.5 },
        { title: 'New Orders', value: '156', icon: ShoppingCart, color: 'bg-primary-500', trend: 8.2 },
        { title: 'Total Products', value: '1,240', icon: Package, color: 'bg-amber-500', trend: -2.4 },
        { title: 'Active Dealers', value: '45', icon: Users, color: 'bg-emerald-500', trend: 5.0 },
    ];

    const recentOrders = [
        { id: '#ORD-7241', customer: 'Arun Kumar', product: 'Spiderman #101', price: '₹499', status: 'Delivered', date: '2 mins ago' },
        { id: '#ORD-7242', customer: 'Sita Ram', product: 'Batman: Year One', price: '₹850', status: 'Pending', date: '15 mins ago' },
        { id: '#ORD-7243', customer: 'Vijay Singh', product: 'Avengers #1', price: '₹1,200', status: 'Shipped', date: '1 hour ago' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
                <p className="text-gray-500">Welcome back, here's what's happening today.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <StatCard key={i} {...stat} />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Orders Table */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                        <h3 className="font-bold text-gray-900">Recent Orders</h3>
                        <button className="text-sm font-bold text-primary-600 hover:text-primary-700">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50/50">
                                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Order ID</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Customer</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Product</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Amount</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {recentOrders.map((order) => (
                                    <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-900">{order.id}</td>
                                        <td className="px-6 py-4 text-gray-600">{order.customer}</td>
                                        <td className="px-6 py-4 text-gray-600">{order.product}</td>
                                        <td className="px-6 py-4 font-bold text-gray-900">{order.price}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider
                        ${order.status === 'Delivered' ? 'bg-green-50 text-green-600' :
                                                    order.status === 'Shipped' ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'}
                      `}>
                                                {order.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Quick Actions / Activity */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-6">
                    <h3 className="font-bold text-gray-900 mb-2">Recent Activity</h3>
                    <div className="space-y-6">
                        {[1, 2, 3].map((item) => (
                            <div key={item} className="flex gap-4">
                                <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
                                    <Clock size={18} className="text-gray-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-900 font-medium">New product added</p>
                                    <p className="text-xs text-gray-500">Dealer "ComicHub" added 5 new variants to Batman comics.</p>
                                    <p className="text-[10px] text-gray-400 mt-1 uppercase font-bold tracking-wider">MARCH 12, 10:30 AM</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full py-3 border border-dashed border-gray-200 rounded-xl text-sm font-bold text-gray-500 hover:bg-gray-50 transition-all mt-4">
                        View All Activity
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DashboardOverview;
