import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchPublicProducts } from "@/store/slice/productSlice";
import { addToCart } from "@/store/slice/cartSlice";
import type { RootState } from "@/store";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Eye, Leaf, Truck, ShieldCheck, ArrowRight } from "lucide-react";

const FeatureCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
    <div className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
        <div className="h-14 w-14 rounded-full bg-green-50 flex items-center justify-center mb-4">
            <Icon className="h-7 w-7 text-green-600" />
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
    </div>
);

const Home = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const { items: products, loading } = useAppSelector((state: RootState) => state.products);
    const { user } = useAppSelector((state: RootState) => state.auth);

    useEffect(() => {
        dispatch(fetchPublicProducts());
    }, [dispatch]);

    const handleAddToCart = (productId: number) => {
        if (!user) {
            navigate("/login");
            return;
        }
        dispatch(addToCart(productId));
    };

    return (
        <div className="flex flex-col min-h-screen bg-slate-50">
            {/* Hero Section */}
            <div className="relative h-[85vh] w-full overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="/assets/hero.png"
                        alt="Farming Landscape"
                        className="w-full h-full object-cover scale-105 animate-subtle-zoom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
                </div>

                <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
                    <div className="max-w-2xl space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000">
                        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-green-500/20 border border-green-500/30 backdrop-blur-md">
                            <Leaf className="h-4 w-4 text-green-400" />
                            <span className="text-xs font-bold text-green-400 uppercase tracking-wider">100% Organic & Fresh</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
                            Farm-to-Table <br />
                            <span className="text-green-400">Simplified.</span>
                        </h1>

                        <p className="text-xl text-gray-200 leading-relaxed max-w-lg">
                            Directly connecting you with local farmers. Get access to the harvest of the day, delivered to your doorstep within hours.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Button
                                size="lg"
                                className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg rounded-xl shadow-xl shadow-green-900/20"
                                onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                Shop Harvest <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                            <Button
                                size="lg"
                                variant="outline"
                                className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-md px-8 py-6 text-lg rounded-xl"
                            >
                                Learn More
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-50 to-transparent" />
            </div>

            {/* Features Section */}
            <section className="py-20 -mt-16 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <FeatureCard
                        icon={Leaf}
                        title="Eco-Friendly"
                        description="Sustainable farming practices that respect the earth and your health."
                    />
                    <FeatureCard
                        icon={Truck}
                        title="Fast Delivery"
                        description="From harvest to your kitchen in record time, ensuring maximum freshness."
                    />
                    <FeatureCard
                        icon={ShieldCheck}
                        title="Verified Farmers"
                        description="Every seller is vetted for quality and ethical farming standards."
                    />
                </div>
            </section>

            {/* Products Section */}
            <div id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
                <div className="flex flex-col items-center mb-16 text-center">
                    <h2 className="text-4xl font-black text-gray-900 tracking-tight sm:text-5xl mb-4">
                        Today's Fresh Harvest
                    </h2>
                    <div className="h-1.5 w-24 bg-green-600 rounded-full"></div>
                    <p className="mt-6 text-xl text-gray-500 max-w-2xl">
                        Hand-picked selections from our community of passionate local farmers.
                    </p>
                </div>

                {loading && products.length === 0 ? (
                    <div className="flex justify-center py-20">
                        <div className="h-12 w-12 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
                    </div>
                ) : products.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                        <p className="text-gray-400 text-lg italic">The fields are resting. Check back soon for new arrivals!</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                        {products.map((product) => (
                            <Card key={product.id} className="group flex flex-col overflow-hidden border-none shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgb(0,0,0,0.1)] transition-all duration-500 rounded-3xl bg-white">
                                <div 
                                    className="aspect-[1/1] w-full bg-gray-50 flex items-center justify-center overflow-hidden relative cursor-pointer"
                                    onClick={() => navigate(`/product/${product.slug}`)}
                                >
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&q=80&w=600'; }}
                                    />
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-2xl shadow-sm">
                                        <span className="text-lg font-black text-green-700">₹{product.price}</span>
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </div>

                                <CardHeader className="pb-2 px-6 pt-6">
                                    <Link to={`/product/${product.slug}`}>
                                        <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-green-700 transition-colors cursor-pointer">
                                            {product.name}
                                        </CardTitle>
                                    </Link>
                                    <div className="flex items-center mt-1 space-x-2">
                                        <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
                                        <p className="text-xs text-gray-400 font-medium tracking-wide uppercase">
                                            {product.farmer?.name || "Independent Farmer"}
                                        </p>
                                    </div>
                                </CardHeader>

                                <CardContent className="px-6 flex-1 cursor-pointer" onClick={() => navigate(`/product/${product.slug}`)}>
                                    <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed italic">
                                        "{product.description || "Freshly harvested produce, packed with nutrients and grown with traditional organic methods for the best taste."}"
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
                                        variant="outline" 
                                        size="icon" 
                                        className="flex-1 rounded-2xl border-gray-100 hover:bg-green-50 hover:text-green-600 hover:border-green-200 py-6"
                                        onClick={() => navigate(`/product/${product.slug}`)}
                                    >
                                        <Eye className="w-4 h-4" />
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                )}
            </div>

            <footer className="bg-white py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-100">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center space-x-2">
                        <Leaf className="h-6 w-6 text-green-600" />
                        <span className="text-xl font-black tracking-tight">Crop Connect </span>
                    </div>
                    <p className="text-gray-400 text-sm">&copy; 2026 De Project Market. Connecting local farmers to your home.</p>
                    <div className="flex space-x-6">
                        <Link to="/terms" className="text-sm font-medium text-gray-500 hover:text-green-600 transition-colors uppercase tracking-widest">Terms</Link>
                        {['Privacy', 'Contact'].map(item => (
                            <a key={item} href="#" className="text-sm font-medium text-gray-500 hover:text-green-600 transition-colors uppercase tracking-widest">{item}</a>
                        ))}
                    </div>

                </div>
            </footer>
        </div>
    );
};

export default Home;

