import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, AreaChart, Area } from "recharts";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchFarmerOrders } from "@/store/slice/orderSlice";
import type { RootState } from "@/store";
import { 
    TrendingUp, 
    ShoppingBag, 
    ArrowUpRight, 
    Clock,
    Package,
    ArrowRight
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const performanceData = [
    { name: "Mon", sales: 400 },
    { name: "Tue", sales: 700 },
    { name: "Wed", sales: 500 },
    { name: "Thu", sales: 900 },
    { name: "Fri", sales: 1100 },
    { name: "Sat", sales: 800 },
    { name: "Sun", sales: 1300 },
];

const Dashboard = () => {
    const dispatch = useAppDispatch();
    const { farmerOrders } = useAppSelector((state: RootState) => state.orders);


    useEffect(() => {
        dispatch(fetchFarmerOrders());
    }, [dispatch]);

    const totalRevenue = farmerOrders.reduce((sum, order) => sum + Number(order.totalAmount), 0);
    const pendingOrders = farmerOrders.filter(o => o.status !== 'delivered' && o.status !== 'cancelled').length;

    const stats = [
        { 
            label: "Total Revenue", 
            value: `₹ ${totalRevenue.toLocaleString()}`, 
            icon: TrendingUp, 
            color: "text-green-700", 
            bg: "bg-green-100",
            trend: "+12.5% from last month"
        },
        { 
            label: "Active Orders", 
            value: pendingOrders.toString(), 
            icon: ShoppingBag, 
            color: "text-emerald-600", 
            bg: "bg-emerald-50",
            trend: "Currently processing"
        },
        { 
            label: "Total Sales", 
            value: farmerOrders.length.toString(), 
            icon: Package, 
            color: "text-lime-600", 
            bg: "bg-lime-50",
            trend: "Successful deliveries"
        },
    ];

    return (
        <div className="p-8 space-y-10 bg-slate-50/30 min-h-screen font-inter">
            {/* Welcome Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight">Farmer Overview</h1>
                    <p className="text-gray-500 font-medium mt-1">Real-time metrics for your agricultural business.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" className="rounded-xl font-bold border-slate-200">Export Report</Button>
                    <Button className="bg-green-600 hover:bg-green-700 rounded-xl font-black shadow-lg shadow-green-600/20">
                        View Shop <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-8 md:grid-cols-3">
                {stats.map((stat, i) => (
                    <Card key={i} className="border-none shadow-xl shadow-gray-200/40 rounded-[2rem] bg-white overflow-hidden group hover:-translate-y-1 transition-all duration-300">
                        <CardContent className="p-8">
                            <div className="flex items-start justify-between mb-4">
                                <div className={cn("h-14 w-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110", stat.bg)}>
                                    <stat.icon className={cn("h-7 w-7", stat.color)} />
                                </div>
                                <span className={cn("text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full", stat.bg, stat.color)}>
                                    Real-time
                                </span>
                            </div>
                            <p className="text-sm font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
                            <h3 className="text-4xl font-black text-gray-900 mt-1 tracking-tighter">{stat.value}</h3>
                            <div className="mt-4 flex items-center text-[10px] font-bold text-gray-400">
                                <Clock className="h-3 w-3 mr-1" /> {stat.trend}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
                {/* Sales Chart */}
                <Card className="lg:col-span-8 border-none shadow-xl shadow-gray-200/40 rounded-[2.5rem] bg-white overflow-hidden">
                    <CardHeader className="p-8 flex flex-row items-center justify-between border-b border-slate-50">
                        <div>
                            <CardTitle className="text-xl font-black text-gray-900 leading-none">Weekly Performance</CardTitle>
                            <p className="text-sm text-gray-400 font-bold mt-2 uppercase tracking-widest">Sales activities across the week</p>
                        </div>
                    </CardHeader>
                    <CardContent className="p-8">
                        <div className="h-[350px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={performanceData}>
                                    <defs>
                                        <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#22c55e" stopOpacity={0.1}/>
                                            <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis 
                                        dataKey="name" 
                                        axisLine={false} 
                                        tickLine={false} 
                                        tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}}
                                        dy={15}
                                    />
                                    <YAxis 
                                        axisLine={false} 
                                        tickLine={false} 
                                        tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}}
                                        dx={-10}
                                    />
                                    <Tooltip 
                                        contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 20px 50px rgba(0,0,0,0.1)', padding: '15px'}}
                                        itemStyle={{fontWeight: 900, color: '#166534'}}
                                    />
                                    <Area 
                                        type="monotone" 
                                        dataKey="sales" 
                                        stroke="#22c55e" 
                                        strokeWidth={4} 
                                        fillOpacity={1} 
                                        fill="url(#colorSales)" 
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Recent Orders Summary */}
                <Card className="lg:col-span-4 border-none shadow-xl shadow-gray-200/40 rounded-[2.5rem] bg-white overflow-hidden">
                    <CardHeader className="p-8 border-b border-slate-50">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-xl font-black text-gray-900">Recent Orders</CardTitle>
                            <Link to="/farmer/orders" className="text-xs font-black text-green-600 uppercase tracking-widest hover:underline">See all</Link>
                        </div>
                    </CardHeader>
                    <CardContent className="p-8">
                        <div className="space-y-8">
                            {farmerOrders.length === 0 ? (
                                <div className="text-center py-10">
                                    <ShoppingBag className="h-12 w-12 text-slate-100 mx-auto mb-4" />
                                    <p className="text-gray-400 font-bold text-sm">No recent orders found.</p>
                                </div>
                            ) : (
                                farmerOrders.slice(0, 4).map((order) => (
                                    <div key={order.id} className="flex items-center justify-between group">
                                        <div className="flex items-center gap-4">
                                            <div className="h-12 w-12 rounded-xl bg-slate-50 flex items-center justify-center font-black text-gray-400 text-xs">
                                                #{order.id}
                                            </div>
                                            <div>
                                                <p className="font-black text-gray-900 text-sm">{order.user.name}</p>
                                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{order.status}</p>
                                            </div>
                                        </div>
                                        <p className="font-black text-green-700 text-sm">₹{order.totalAmount}</p>
                                    </div>
                                ))
                            )}
                        </div>
                        
                        <Button asChild variant="outline" className="w-full mt-10 rounded-2xl py-7 font-black text-gray-500 border-slate-100 hover:bg-slate-50 hover:text-green-600 transition-all">
                            <Link to="/farmer/orders">
                                Manage Full Catalog <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;