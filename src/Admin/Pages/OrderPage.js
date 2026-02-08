import React from 'react';
import { Search, ShoppingBag, Eye, Truck, CheckCircle, XCircle, Clock, Filter } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';


const OrderPage = () => {
    const { user } = useAuth();
    const mockOrders = [
        { id: 'ORD-8291', customer: 'Tushar Sharma', date: '2024-02-08', total: 1250, status: 'delivered', items: 3, dealerId: 'admin_id' },
        { id: 'ORD-8292', customer: 'John Doe', date: '2024-02-08', total: 850, status: 'shipped', items: 1, dealerId: 'dealer_id' },
        { id: 'ORD-8293', customer: 'Alice Smith', date: '2024-02-07', total: 2100, status: 'pending', items: 5, dealerId: 'dealer_id' },
    ].filter(o => user?.role === 'admin' || o.dealerId === 'dealer_id');


    const getStatusStyles = (status) => {
        switch (status) {
            case 'delivered': return 'bg-green-50 text-green-600';
            case 'shipped': return 'bg-blue-50 text-blue-600';
            case 'pending': return 'bg-amber-50 text-amber-600';
            default: return 'bg-gray-50 text-gray-600';
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Order Management</h1>
                    <p className="text-gray-500">Track and fulfill comic orders from your customers.</p>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50 shadow-sm transition-all">
                        <Filter size={18} />
                        Filter
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Total Orders', value: '1,280', icon: ShoppingBag, color: 'text-primary-600' },
                    { label: 'Pending', value: '45', icon: Clock, color: 'text-amber-600' },
                    { label: 'Shipped', value: '92', icon: Truck, color: 'text-blue-600' },
                    { label: 'Delivered', value: '1,143', icon: CheckCircle, color: 'text-green-600' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                        <div className={`p-2 w-10 h-10 rounded-xl mb-4 flex items-center justify-center ${stat.color} bg-gray-50`}>
                            <stat.icon size={20} />
                        </div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                        <h4 className="text-2xl font-black text-gray-900">{stat.value}</h4>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50/50">
                                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider">Order ID</th>
                                <th className="px-6 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider">Customer</th>
                                <th className="px-6 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider">Amount</th>
                                <th className="px-6 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 text-sm">
                            {mockOrders.map((order) => (
                                <tr key={order.id} className="hover:bg-gray-50/50 transition-colors group">
                                    <td className="px-8 py-5">
                                        <span className="font-mono font-bold text-primary-600 uppercase">{order.id}</span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-gray-900">{order.customer}</span>
                                            <span className="text-xs text-gray-500">{order.items} Items</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-gray-600 font-medium">
                                        {order.date}
                                    </td>
                                    <td className="px-6 py-5 font-black text-gray-900">
                                        ₹{order.total.toLocaleString()}
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusStyles(order.status)}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <button className="flex items-center gap-2 ml-auto px-4 py-2 bg-gray-50 text-gray-700 font-bold rounded-xl hover:bg-primary-50 hover:text-primary-600 transition-all">
                                            <Eye size={16} />
                                            Details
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
};

export default OrderPage;
