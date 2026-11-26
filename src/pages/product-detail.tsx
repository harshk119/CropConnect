import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchProductBySlug } from "@/store/slice/productSlice";
import { addToCart } from "@/store/slice/cartSlice";
import type { RootState } from "@/store";
import { Button } from "@/components/ui/button";
import { 
    ShoppingCart, 
    ArrowLeft, 
    Leaf, 
    ShieldCheck, 
    Truck, 
    Star,
    MapPin,
} from "lucide-react";

const ProductDetail = () => {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const { currentProduct: product, loading, error } = useAppSelector((state: RootState) => state.products);
    const { user } = useAppSelector((state: RootState) => state.auth);

    useEffect(() => {
        if (slug) {
            dispatch(fetchProductBySlug(slug));
        }
    }, [slug, dispatch]);

    const handleAddToCart = () => {
        if (!user) {
            navigate("/login");
            return;
        }
        if (product) {
            dispatch(addToCart(product.id));
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <div className="h-16 w-16 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6 text-center">
                <div className="h-20 w-20 bg-red-50 rounded-full flex items-center justify-center mb-6">
                    <Leaf className="h-10 w-10 text-red-500 rotate-180" />
                </div>
                <h2 className="text-3xl font-black text-gray-900 mb-2 tracking-tight">Product Not Found</h2>
                <p className="text-gray-500 mb-8 max-w-sm font-medium">The harvest you're looking for might have been moved or is no longer available.</p>
                <Button onClick={() => navigate("/home")} className="bg-green-600 hover:bg-green-700 py-6 px-8 rounded-xl font-bold">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Market
                </Button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
                <Button 
                    variant="ghost" 
                    onClick={() => navigate(-1)} 
                    className="mb-12 text-gray-400 hover:text-green-600 font-bold transition-colors"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Catalog
                </Button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
                    {/* Image Section */}
                    <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000">
                        <div className="aspect-square rounded-[3rem] overflow-hidden bg-slate-50 border border-slate-100 shadow-2xl relative group">
                            <img 
                                src={product.image} 
                                alt={product.name} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&q=80&w=1200'; }}
                            />
                            <div className="absolute top-8 right-8 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2">
                                <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                                <span className="font-black text-gray-900 text-sm">4.9 Product Score</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-6">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="aspect-square rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                                    <img 
                                        src={product.image} 
                                        alt={`view-${i}`} 
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="space-y-10 animate-in fade-in slide-in-from-right-8 duration-1000">
                        <div className="space-y-4">
                            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-green-50 text-green-700 border border-green-100">
                                <Leaf className="h-4 w-4" />
                                <span className="text-xs font-black uppercase tracking-widest">Fresh Harvest</span>
                            </div>
                            <h1 className="text-5xl md:text-6xl font-black text-gray-900 leading-[1.1] tracking-tight">
                                {product.name}
                            </h1>
                            <div className="flex items-center gap-6 pt-2">
                                <div className="flex items-center gap-2">
                                    <div className="h-10 w-10 rounded-xl bg-green-600 flex items-center justify-center text-white font-black">
                                        {product.farmer?.name?.charAt(0) || "F"}
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Produced by</p>
                                        <p className="text-sm font-bold text-gray-900">{product.farmer?.name || "Independent Farmer"}</p>
                                    </div>
                                </div>
                                <div className="h-10 w-px bg-slate-100 hidden sm:block" />
                                <div className="hidden sm:flex items-center gap-2">
                                    <MapPin className="h-5 w-5 text-gray-400" />
                                    <p className="text-sm font-medium text-gray-500">{product.farmer?.location || "Local Organic Farms"}</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-50/50 rounded-[2.5rem] p-10 border border-slate-100 space-y-8">
                            <div className="flex items-baseline gap-3">
                                <span className="text-5xl font-black text-green-700 tracking-tighter">₹{product.price}</span>
                                <span className="text-gray-400 font-bold text-lg uppercase tracking-widest">/ Per Kilogram</span>
                            </div>

                            <p className="text-gray-500 text-lg leading-relaxed font-medium">
                                {product.description || "Every harvest is hand-picked to ensure maximum nutrient density and peak flavor. Our sustainable farming practices respect both the earth and your family's health."}
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button 
                                    className="flex-[2] bg-gray-900 hover:bg-green-600 text-white font-black rounded-2xl py-8 text-xl shadow-2xl transition-all hover:-translate-y-1 active:scale-95 group"
                                    onClick={handleAddToCart}
                                >
                                    <ShoppingCart className="mr-3 h-6 w-6 group-hover:scale-110 transition-transform" /> Add to Basket
                                </Button>
                                <Button variant="outline" className="flex-1 rounded-2xl py-8 font-black border-slate-200 hover:bg-slate-50 transition-all active:scale-95">
                                    Save for Later
                                </Button>
                            </div>
                        </div>

                        {/* Social Proof & Features */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
                            <div className="flex items-start gap-4">
                                <div className="h-12 w-12 rounded-2xl bg-green-50 flex items-center justify-center shrink-0">
                                    <ShieldCheck className="h-6 w-6 text-green-600" />
                                </div>
                                <div>
                                    <h4 className="font-black text-gray-900 leading-tight">Secure Payment</h4>
                                    <p className="text-sm text-gray-500 font-medium">Safe and verified transactions for every purchase.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="h-12 w-12 rounded-2xl bg-green-50 flex items-center justify-center shrink-0">
                                    <Truck className="h-6 w-6 text-green-600" />
                                </div>
                                <div>
                                    <h4 className="font-black text-gray-900 leading-tight">Priority Delivery</h4>
                                    <p className="text-sm text-gray-500 font-medium">Direct routing from the farm to your doorstep.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Farmer Info Banner */}
                <div className="mt-24 bg-green-900 rounded-[3rem] p-12 lg:p-16 relative overflow-hidden text-center lg:text-left">
                    <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
                        <Leaf className="w-full h-full text-white" />
                    </div>
                    <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
                        <div className="max-w-xl space-y-4">
                            <h3 className="text-3xl font-black text-white">Know Your Farmer</h3>
                            <p className="text-green-200 text-lg font-medium leading-relaxed">
                                Supporting {product.farmer?.name || "local farmers"} means investing in sustainable agriculture and strengthening your local community.
                            </p>
                        </div>
                        <Button 
                            className="bg-white text-green-900 hover:bg-green-50 font-black rounded-2xl px-10 py-7 text-lg shadow-xl shadow-green-950/20"
                            onClick={() => navigate(`/farmer-profile/${product.farmerId}`)}
                        >
                            View Farmer Profile
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
