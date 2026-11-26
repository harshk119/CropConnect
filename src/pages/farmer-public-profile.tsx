import { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchFarmerProfile } from "@/store/slice/productSlice";
import { addToCart } from "@/store/slice/cartSlice";
import type { RootState } from "@/store";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
    ShoppingCart, 
    Eye, 
    Leaf, 
    MapPin, 
    Phone, 
    Mail, 
    Calendar,
    ArrowLeft,
    CheckCircle2
} from "lucide-react";

const FarmerPublicProfile = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const { currentFarmer: farmer, farmerProducts: products, loading, error } = useAppSelector((state: RootState) => state.products);
    const { user } = useAppSelector((state: RootState) => state.auth);

    useEffect(() => {
        if (id) {
            dispatch(fetchFarmerProfile(Number(id)));
        }
    }, [id, dispatch]);

    const handleAddToCart = (productId: number) => {
        if (!user) {
            navigate("/login");
            return;
        }
        dispatch(addToCart(productId));
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <div className="h-16 w-16 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
            </div>
        );
    }

    if (error || !farmer) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6 text-center">
                <h2 className="text-3xl font-black text-gray-900 mb-2">Farmer Not Found</h2>
                <Button onClick={() => navigate("/home")} className="mt-4 bg-green-600">Back to Home</Button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50/50">
            {/* Farmer Header Hero */}
            <div className="bg-green-900 h-64 md:h-80 relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <img 
                        src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2000" 
                        alt="Farm Background" 
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-green-900 to-transparent" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10 pb-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    {/* Sidebar Info */}
                    <div className="lg:col-span-4 space-y-6">
                        <Card className="border-none shadow-2xl rounded-[2.5rem] bg-white overflow-hidden">
                            <CardContent className="p-8 flex flex-col items-center text-center">
                                <div className="h-32 w-32 rounded-[2rem] bg-green-100 flex items-center justify-center text-green-700 text-5xl font-black mb-6 shadow-xl shadow-green-900/10 border-4 border-white">
                                    {farmer.name.charAt(0)}
                                </div>
                                <h1 className="text-3xl font-black text-gray-900 tracking-tight mb-2">{farmer.name}</h1>
                                <div className="flex items-center gap-2 text-green-600 font-bold text-sm bg-green-50 px-4 py-1.5 rounded-full mb-8">
                                    <CheckCircle2 className="h-4 w-4" /> Verified Producer
                                </div>

                                <div className="w-full space-y-6 pt-6 border-t border-slate-50">
                                    <div className="flex items-center gap-4 text-left group cursor-default">
                                        <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 group-hover:bg-green-50 group-hover:text-green-600 transition-colors">
                                            <MapPin className="h-5 w-5 text-gray-400 group-hover:text-green-600" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Location</p>
                                            <p className="font-bold text-gray-900">{farmer.location || "Local Organic Region"}</p>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-center gap-4 text-left group cursor-default">
                                        <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 group-hover:bg-green-50 group-hover:text-green-600 transition-colors">
                                            <Mail className="h-5 w-5 text-gray-400 group-hover:text-green-600" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Email Address</p>
                                            <p className="font-bold text-gray-900 truncate max-w-[180px]">{farmer.email}</p>
                                        </div>
                                    </div>

                                    {farmer.phone && (
                                        <div className="flex items-center gap-4 text-left group cursor-default">
                                            <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 group-hover:bg-green-50 group-hover:text-green-600 transition-colors">
                                                <Phone className="h-5 w-5 text-gray-400 group-hover:text-green-600" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Phone Number</p>
                                                <p className="font-bold text-gray-900">{farmer.phone}</p>
                                            </div>
                                        </div>
                                    )}

                                    <div className="flex items-center gap-4 text-left group cursor-default">
                                        <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 group-hover:bg-green-50 group-hover:text-green-600 transition-colors">
                                            <Calendar className="h-5 w-5 text-gray-400 group-hover:text-green-600" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Member Since</p>
                                            <p className="font-bold text-gray-900">April 2026</p>
                                        </div>
                                    </div>
                                </div>

                                <Button className="w-full mt-10 bg-gray-900 hover:bg-green-600 text-white font-black py-7 rounded-2xl shadow-xl transition-all">
                                    Contact Producer
                                </Button>
                            </CardContent>
                        </Card>

                        <Card className="border-none shadow-2xl rounded-[2.5rem] bg-green-900 overflow-hidden text-white p-8 space-y-4">
                            <Leaf className="h-10 w-10 text-green-400 mb-2" />
                            <h3 className="text-xl font-black">Sustainable Commitment</h3>
                            <p className="text-green-100 text-sm font-medium leading-relaxed opacity-80">
                                This producer has committed to 100% organic practices and direct trade transparency, ensuring you get the best quality while they get the best value.
                            </p>
                        </Card>
                    </div>

                    {/* Product Grid */}
                    <div className="lg:col-span-8 space-y-10">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 overflow-hidden">
                            <div>
                                <h2 className="text-4xl font-black text-gray-900 tracking-tight">Farm Inventory</h2>
                                <p className="text-gray-500 font-medium mt-1 uppercase tracking-widest text-xs">Fresh selections available today</p>
                            </div>
                            <Button 
                                variant="outline" 
                                onClick={() => navigate("/home")}
                                className="rounded-xl font-bold border-slate-200"
                            >
                                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Market
                            </Button>
                        </div>

                        {products.length === 0 ? (
                            <div className="bg-white rounded-[3rem] p-20 text-center border-2 border-dashed border-slate-200">
                                <p className="text-gray-400 font-bold italic">This producer currently has no active listings.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                {products.map((product) => (
                                    <Card key={product.id} className="group flex flex-col overflow-hidden border-none shadow-xl shadow-gray-200/40 hover:shadow-green-900/5 transition-all duration-500 rounded-3xl bg-white">
                                        <div className="aspect-[1/1] w-full bg-gray-50 flex items-center justify-center overflow-hidden relative">
                                            <img 
                                                src={product.image} 
                                                alt={product.name} 
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            />
                                            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-2xl shadow-sm">
                                                <span className="text-lg font-black text-green-700">₹{product.price}</span>
                                            </div>
                                        </div>
                                        
                                        <CardHeader className="pb-2 px-6 pt-6">
                                            <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-green-700 transition-colors">
                                                {product.name}
                                            </CardTitle>
                                        </CardHeader>
                                        
                                        <CardContent className="px-6 flex-1">
                                            <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed italic">
                                                "{product.description || "Freshly harvested produce, packed with nutrients and grown with traditional organic methods."}"
                                            </p>
                                        </CardContent>
                                        
                                        <CardFooter className="p-6 pt-2 flex gap-2">
                                            <Button 
                                                className="flex-[3] bg-gray-900 hover:bg-green-600 text-white font-bold rounded-2xl transition-all duration-300 transform active:scale-95 py-6"
                                                onClick={() => handleAddToCart(product.id)}
                                            >
                                                <ShoppingCart className="w-4 h-4 mr-2" /> Add to Cart
                                            </Button>
                                            <Button 
                                                asChild
                                                variant="outline" 
                                                size="icon" 
                                                className="flex-1 rounded-2xl border-gray-100 hover:bg-green-50 hover:text-green-600 hover:border-green-200 py-6"
                                            >
                                                <Link to={`/product/${product.slug}`}>
                                                    <Eye className="w-4 h-4" />
                                                </Link>
                                            </Button>
                                        </CardFooter>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FarmerPublicProfile;
