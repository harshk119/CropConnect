import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchCustomerOrders, type Order, type OrderItem } from "@/store/slice/orderSlice";

import type { RootState } from "@/store";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

import { 
    Package, 
    Truck, 
    CheckCircle2, 
    Clock, 
    ChevronRight, 
    ShoppingBag,
    MapPin,
    Calendar
} from "lucide-react";
import { cn } from "@/lib/utils";

const statusConfig = {
    placed: { icon: Clock, label: "Order Placed", color: "text-emerald-600", bg: "bg-emerald-50" },
    packing: { icon: Package, label: "Packing", color: "text-green-600", bg: "bg-green-50" },
    dispatched: { icon: Truck, label: "On the Way", color: "text-teal-600", bg: "bg-teal-50" },
    delivered: { icon: CheckCircle2, label: "Delivered", color: "text-green-700", bg: "bg-green-100" },
    cancelled: { icon: CheckCircle2, label: "Cancelled", color: "text-red-600", bg: "bg-red-50" },
};

export default function Orders() {
    const dispatch = useAppDispatch();
    const { orders, loading } = useAppSelector((state: RootState) => state.orders);

    useEffect(() => {
        dispatch(fetchCustomerOrders());
    }, [dispatch]);

    if (loading && orders.length === 0) {
        return (
            <div className="flex-1 flex items-center justify-center p-20">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50/50 p-8 md:p-16 font-inter">

            <div className="max-w-5xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div className="flex items-center gap-4">
                        <div className="h-14 w-14 rounded-2xl bg-green-600 flex items-center justify-center shadow-lg shadow-green-600/20">
                            <Package className="h-7 w-7 text-white" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-gray-900 tracking-tight">Order Tracking</h1>
                            <p className="text-gray-500 font-medium tracking-wide">Monitor your fresh harvest journey</p>
                        </div>
                    </div>
                </div>

                {orders.length === 0 ? (
                    <div className="bg-white rounded-[3rem] border border-gray-100 p-20 text-center shadow-xl shadow-gray-200/20">
                        <div className="mx-auto w-32 h-32 bg-slate-50 rounded-full flex items-center justify-center mb-10">
                            <ShoppingBag className="h-12 w-12 text-gray-300" />
                        </div>
                        <h2 className="text-3xl font-black text-gray-900 mb-4">No Orders Yet</h2>
                        <p className="text-gray-500 mb-10 max-w-sm mx-auto font-medium text-lg leading-relaxed">Place your first order and watch the freshness come to your doorstep!</p>
                        <Button asChild className="bg-green-600 hover:bg-green-700 py-7 px-10 text-xl font-black rounded-2xl shadow-xl shadow-green-600/20 transition-all active:scale-[0.98]">
                            <Link to="/home">Explore Market</Link>
                        </Button>
                    </div>
                ) : (
                    <div className="space-y-8">
                        {orders.map((order: Order) => {
                            const currentStatus = (order.status as keyof typeof statusConfig) || "placed";
                            const Config = statusConfig[currentStatus];
                            
                            return (
                                <Card key={order.id} className="border-none shadow-2xl rounded-[2.5rem] bg-white overflow-hidden group hover:shadow-green-900/5 transition-all duration-500">
                                    <div className="p-8 md:p-10">
                                        <div className="flex flex-col md:flex-row justify-between gap-8 mb-10">
                                            <div className="space-y-4">
                                                <div className="flex items-center gap-3">
                                                    <span className="bg-slate-100 text-gray-500 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
                                                        Order #{order.id}
                                                    </span>
                                                    <div className={cn("flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest", Config.bg, Config.color)}>
                                                        <Config.icon className="h-3.5 w-3.5" />
                                                        {Config.label}
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-4 text-gray-400 font-bold text-sm">
                                                    <div className="flex items-center gap-1.5">
                                                        <Calendar className="h-4 w-4" />
                                                        {new Date(order.createdAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
                                                    </div>
                                                    <div className="flex items-center gap-1.5">
                                                        <MapPin className="h-4 w-4" />
                                                        {order.address}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-sm font-black text-gray-400 uppercase tracking-widest mb-1">Total Paid</p>
                                                <p className="text-4xl font-black text-green-700 tracking-tighter">₹{order.totalAmount}</p>
                                            </div>
                                        </div>

                                        {/* Status Stepper */}
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 relative">
                                            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 hidden md:block" />
                                            {["placed", "packing", "dispatched", "delivered"].map((s, i) => {
                                                const stepConfig = statusConfig[s as keyof typeof statusConfig];
                                                const isCompleted = ["placed", "packing", "dispatched", "delivered"].indexOf(order.status) >= i;
                                                const isActive = order.status === s;

                                                return (
                                                    <div key={s} className="relative z-10 flex flex-col items-center">
                                                        <div className={cn(
                                                            "h-12 w-12 rounded-2xl flex items-center justify-center transition-all duration-500 mb-3",
                                                            isCompleted ? "bg-green-600 text-white shadow-lg shadow-green-600/20" : "bg-white text-gray-300 border-2 border-slate-100",
                                                            isActive && "scale-125 ring-4 ring-green-100"
                                                        )}>
                                                            <stepConfig.icon className="h-6 w-6" />
                                                        </div>
                                                        <span className={cn("text-[10px] font-black uppercase tracking-widest text-center", isCompleted ? "text-gray-900" : "text-gray-300")}>
                                                            {stepConfig.label}
                                                        </span>
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        <div className="bg-slate-50/50 rounded-3xl p-6 md:p-8 space-y-6">
                                            {order.items.map((item: OrderItem) => (

                                                <div key={item.id} className="flex items-center justify-between">
                                                    <div className="flex items-center gap-6">
                                                        <div className="h-16 w-16 rounded-2xl overflow-hidden border border-white shadow-sm">
                                                            <img 
                                                                src={item.product.image} 
                                                                alt={item.product.name} 
                                                                className="w-full h-full object-cover"
                                                                onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/200x200/e2e8f0/64748b?text=Fresh'; }}
                                                            />
                                                        </div>
                                                        <div>
                                                            <p className="font-black text-gray-900 text-lg">{item.product.name}</p>
                                                            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">
                                                                {item.quantity} x ₹{item.priceAtPurchase} • <span className="text-green-600">{item.product.farmer?.name}</span>
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <ChevronRight className="h-5 w-5 text-gray-300" />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </Card>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
