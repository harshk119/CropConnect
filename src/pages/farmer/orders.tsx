import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchFarmerOrders, updateOrderStatus } from "@/store/slice/orderSlice";
import type { RootState } from "@/store";
import { Card } from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { 
    Clock, 
    MapPin,
    User,
    ArrowUpRight,
    ShoppingBag,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Link } from "react-router-dom";

export default function FarmerOrders() {
    const dispatch = useAppDispatch();
    const { farmerOrders, loading } = useAppSelector((state: RootState) => state.orders);

    useEffect(() => {
        dispatch(fetchFarmerOrders());
    }, [dispatch]);

    const handleStatusChange = async (orderId: number, status: string) => {
        const resultAction = await dispatch(updateOrderStatus({ orderId, status }));
        if (updateOrderStatus.fulfilled.match(resultAction)) {
            toast.success(`Order #${orderId} marked as ${status}`);
        } else {
            toast.error("Failed to update status");
        }
    };

    if (loading && farmerOrders.length === 0) {
        return (
            <div className="flex-1 flex items-center justify-center p-20">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50/50 font-inter">
            {/* Farmer Sub-Nav */}
            <div className="bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center gap-8">
                    <Link to="/farmer/dashboard" className="text-sm font-black text-gray-400 uppercase tracking-widest hover:text-green-600 transition-colors">Overview</Link>
                    <Link to="/farmer/product" className="text-sm font-black text-gray-400 uppercase tracking-widest hover:text-green-600 transition-colors">My Products</Link>
                    <Link to="/farmer/orders" className="text-sm font-black text-green-600 uppercase tracking-widest border-b-2 border-green-600 h-16 flex items-center">Orders</Link>
                </div>
            </div>

            <div className="max-w-7xl mx-auto p-6 md:p-12">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div className="flex items-center gap-4">
                        <div className="h-14 w-14 rounded-2xl bg-green-600 flex items-center justify-center shadow-lg shadow-green-600/20">
                            <ShoppingBag className="h-7 w-7 text-white" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-gray-900 tracking-tight">Order Management</h1>
                            <p className="text-gray-500 font-medium tracking-wide">Fulfill customer demands and track status</p>
                        </div>
                    </div>
                </div>

                {farmerOrders.length === 0 ? (
                    <Card className="border-none shadow-xl rounded-[3rem] p-20 text-center bg-white flex flex-col items-center">
                        <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                            <Clock className="h-10 w-10 text-gray-300" />
                        </div>
                        <h2 className="text-2xl font-black text-gray-900 mb-2">No active orders</h2>
                        <p className="text-gray-500 max-w-sm mb-8 font-medium">When customers buy your products, they will appear here for processing.</p>
                        <Button asChild className="bg-green-600 hover:bg-green-700 py-6 px-8 rounded-xl font-bold">
                            <Link to="/farmer/product">Add New Products</Link>
                        </Button>
                    </Card>
                ) : (
                    <div className="grid grid-cols-1 gap-8">
                        {farmerOrders.map((order) => (
                            <Card key={order.id} className="border-none shadow-xl rounded-[2.5rem] bg-white overflow-hidden hover:shadow-green-900/5 transition-all duration-500">
                                <div className="p-8 md:p-10 flex flex-col lg:flex-row gap-10">
                                    <div className="flex-1 space-y-8">
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                            <div className="space-y-4">
                                                <div className="flex items-center gap-4">
                                                    <span className="bg-slate-100 text-gray-500 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                                                        Order #{order.id}
                                                    </span>
                                                    <div className={cn(
                                                        "flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest",
                                                        order.status === 'delivered' ? "bg-green-50 text-green-600" : "bg-orange-50 text-orange-600"
                                                    )}>
                                                        <Clock className="h-3 w-3" />
                                                        {order.status}
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-6">
                                                    <div className="flex items-center gap-2 text-gray-900 font-black text-lg">
                                                        <User className="h-5 w-5 text-gray-400" />
                                                        {order.user.name}
                                                    </div>
                                                    <div className="flex items-center gap-2 text-gray-400 font-bold text-sm">
                                                        <MapPin className="h-4 w-4" />
                                                        {order.address}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="bg-slate-50 p-4 px-8 rounded-3xl text-center md:text-right">
                                                <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Total Payout</p>
                                                <p className="text-3xl font-black text-green-700 tracking-tighter">₹{order.totalAmount}</p>
                                            </div>
                                        </div>

                                        <div className="bg-slate-50/50 rounded-3xl p-6 md:p-8 space-y-6">
                                            {order.items.map((item) => (
                                                <div key={item.id} className="flex items-center justify-between group">
                                                    <div className="flex items-center gap-6">
                                                        <div className="h-16 w-16 rounded-2xl overflow-hidden border border-white shadow-sm transition-transform group-hover:scale-105">
                                                            <img 
                                                                src={item.product.image} 
                                                                alt={item.product.name} 
                                                                className="w-full h-full object-cover"
                                                            />
                                                        </div>
                                                        <div>
                                                            <p className="font-black text-gray-900 text-lg">{item.product.name}</p>
                                                            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">
                                                                {item.quantity} kg selected
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="font-black text-gray-900">₹{Number(item.priceAtPurchase) * item.quantity}</p>
                                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">₹{item.priceAtPurchase}/kg</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="w-full lg:w-72 space-y-6 lg:border-l lg:border-slate-100 lg:pl-10">
                                        <div className="space-y-3">
                                            <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Update Order Status</p>
                                            <Select 
                                                defaultValue={order.status} 
                                                onValueChange={(val) => handleStatusChange(order.id, val)}
                                            >
                                                <SelectTrigger className="w-full h-14 rounded-2xl border-none bg-slate-50 font-black text-gray-900 shadow-sm focus:ring-2 focus:ring-green-600 transition-all">
                                                    <SelectValue placeholder="Select Status" />
                                                </SelectTrigger>
                                                <SelectContent className="rounded-2xl shadow-2xl border-none p-2">
                                                    <SelectItem value="placed" className="rounded-xl py-3 font-bold">Placed</SelectItem>
                                                    <SelectItem value="packing" className="rounded-xl py-3 font-bold text-orange-600">Packing</SelectItem>
                                                    <SelectItem value="dispatched" className="rounded-xl py-3 font-bold text-purple-600">Dispatch</SelectItem>
                                                    <SelectItem value="delivered" className="rounded-xl py-3 font-bold text-green-600">Delivered</SelectItem>
                                                    <SelectItem value="cancelled" className="rounded-xl py-3 font-bold text-red-600">Cancel</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        <div className="space-y-3 pt-6">
                                            <Button className="w-full h-14 bg-gray-900 hover:bg-black text-white rounded-2xl font-black shadow-lg shadow-gray-900/10 transition-all active:scale-[0.98]">
                                                Print Invoice <ArrowUpRight className="ml-2 h-4 w-4" />
                                            </Button>
                                            <Button className="w-full h-14 bg-white hover:bg-slate-50 text-gray-500 rounded-2xl font-black border border-slate-100">
                                                Contact Buyer
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
