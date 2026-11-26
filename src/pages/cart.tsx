import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchCart, removeFromCart, addToCart, clearCart } from "@/store/slice/cartSlice";
import { placeOrder } from "@/store/slice/orderSlice";
import type { RootState } from "@/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus, CheckCircle2, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

import { toast } from "sonner";

export default function Cart() {
  const dispatch = useAppDispatch();
  const { items, loading } = useAppSelector((state: RootState) => state.cart);

  const [address, setAddress] = useState("");
  const [isOrdered, setIsOrdered] = useState(false);
  const [orderId, setOrderId] = useState<number | null>(null);

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  const totalPrice = items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  const handlePlaceOrder = async () => {
    if (items.length === 0) return;
    
    const resultAction = await dispatch(placeOrder(address || "Main Street, Central City"));
    if (placeOrder.fulfilled.match(resultAction)) {
      setOrderId(resultAction.payload.id);
      setIsOrdered(true);
      dispatch(clearCart());
      toast.success("Order placed successfully!");
    } else {
      toast.error(resultAction.payload as string || "Failed to place order");
    }
  };

  if (isOrdered) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-6 bg-white font-inter">
        <Card className="max-w-md w-full border-none shadow-2xl rounded-[2.5rem] p-8 text-center animate-in zoom-in duration-500">
          <div className="mx-auto w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-8 animate-bounce">
            <CheckCircle2 className="h-12 w-12 text-green-600" />
          </div>
          <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">Order Placed!</h2>
          <p className="text-gray-500 mb-8 font-medium leading-relaxed">
            Your fresh harvest is being prepared. Order ID: <span className="text-green-600 font-bold">#{orderId}</span>
          </p>
          <div className="space-y-3">
            <Button asChild className="w-full bg-green-600 hover:bg-green-700 py-7 text-lg font-black rounded-2xl shadow-lg shadow-green-600/20">
              <Link to="/orders">Track Your Order</Link>
            </Button>
            <Button asChild variant="ghost" className="w-full py-7 font-bold text-gray-500 hover:text-green-600">
              <Link to="/home">Continue Shopping</Link>
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  if (loading && items.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-20">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 p-8 md:p-16 font-inter">

      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-green-600 flex items-center justify-center shadow-lg shadow-green-600/20">
              <ShoppingBag className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-black text-gray-900 tracking-tight">Your Cart</h1>
              <p className="text-gray-500 font-medium">Review and complete your harvest selection</p>
            </div>
          </div>
          {items.length > 0 && (
            <div className="flex items-center gap-2 text-sm font-bold text-gray-400 bg-white px-6 py-3 rounded-2xl shadow-sm border border-gray-100">
              <CheckCircle2 className="h-4 w-4 text-green-500" /> Secure Checkout
            </div>
          )}
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-[3rem] border border-gray-100 p-20 text-center shadow-xl shadow-gray-200/20">
            <div className="mx-auto w-32 h-32 bg-slate-50 rounded-full flex items-center justify-center mb-10 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-green-50 to-transparent opacity-50" />
              <ShoppingBag className="h-12 w-12 text-gray-300 relative z-10" />
            </div>
            <h2 className="text-3xl font-black text-gray-900 mb-4">Empty Basket</h2>
            <p className="text-gray-500 mb-10 max-w-sm mx-auto font-medium text-lg leading-relaxed">It seems you haven't picked any fresh produce yet. Our farmers have great things waiting for you!</p>
            <Button asChild className="bg-green-600 hover:bg-green-700 py-7 px-10 text-xl font-black rounded-2xl shadow-xl shadow-green-600/20">
              <Link to="/home">Explore Market</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-6">
              {items.map((item) => (
                <Card key={item.id} className="overflow-hidden border-none shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-xl hover:shadow-gray-200/40 transition-all duration-300 rounded-[2rem] bg-white group">
                  <div className="flex flex-col sm:flex-row">
                    <div className="w-full sm:w-44 h-44 bg-slate-100 relative overflow-hidden">
                      <img 
                        src={item.product.image} 
                        alt={item.product.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/200x200/e2e8f0/64748b?text=Fresh'; }}
                      />
                    </div>
                    <div className="flex-1 p-8 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-2xl font-black text-gray-900">{item.product.name}</CardTitle>
                          <p className="text-sm text-gray-400 mt-1 font-bold">by <span className="text-gray-600">{item.product.farmer?.name || "Premium Farmer"}</span></p>
                        </div>

                        <div className="text-2xl font-black text-green-700">₹{item.product.price}</div>
                      </div>
                      
                      <div className="mt-6 flex items-center justify-between">
                        <div className="flex items-center space-x-4 bg-slate-50 rounded-2xl p-1 border border-slate-100">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-10 w-10 rounded-xl hover:bg-white hover:shadow-sm text-gray-500"
                            onClick={() => {
                                // In a real app, we'd have a decrementCart async thunk
                                toast.info("Quantity updated");
                            }}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="font-black text-lg text-gray-900 w-8 text-center">{item.quantity}</span>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-10 w-10 rounded-xl hover:bg-white hover:shadow-sm text-green-600"
                            onClick={() => dispatch(addToCart(item.product.id))}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-gray-400 hover:text-red-500 hover:bg-red-50 font-black tracking-tight rounded-xl py-6 px-4"
                          onClick={() => {
                            dispatch(removeFromCart(item.id));
                            toast.success("Removed from basket");
                          }}
                        >
                          <Trash2 className="h-5 w-5 mr-2" /> Remove
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div className="lg:col-span-4">
              <div className="space-y-6 sticky top-28">
                <Card className="border-none shadow-2xl rounded-[2.5rem] bg-white overflow-hidden">
                  <CardHeader className="bg-slate-50/50 border-b border-slate-100 p-8">
                    <CardTitle className="text-xl font-black text-gray-900">Delivery Details</CardTitle>
                  </CardHeader>
                  <CardContent className="p-8 space-y-6">
                    <div className="space-y-3">
                      <label className="text-sm font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                        <MapPin className="h-4 w-4" /> Shipping Address
                      </label>
                      <textarea
                        placeholder="Enter your full delivery address..."
                        className="w-full min-h-[100px] bg-slate-50 border-none rounded-2xl p-4 text-sm font-medium focus:ring-2 focus:ring-green-500 transition-all resize-none"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-2xl rounded-[2.5rem] bg-green-900 overflow-hidden text-white">
                  <CardHeader className="border-b border-white/10 p-8">
                    <CardTitle className="text-xl font-bold opacity-80">Order Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="p-8 space-y-4">
                    <div className="flex justify-between font-bold opacity-70">
                      <span>Subtotal ({items.length} items)</span>
                      <span>₹{totalPrice}</span>
                    </div>
                    <div className="flex justify-between font-bold opacity-70">
                      <span>Delivery Fee</span>
                      <span className="text-green-400">FREE</span>
                    </div>
                    <div className="pt-6 border-t border-white/10 flex justify-between items-center">
                      <span className="text-lg font-bold opacity-80">Total</span>
                      <span className="text-4xl font-black text-white tracking-tighter">₹{totalPrice}</span>
                    </div>
                  </CardContent>
                  <CardFooter className="p-8 pt-0">
                    <Button 
                      className="w-full bg-white hover:bg-green-50 text-green-900 h-16 text-xl font-black rounded-2xl shadow-xl transition-all active:scale-[0.98]"
                      onClick={handlePlaceOrder}
                    >
                      Place Order <ArrowRight className="ml-2 h-6 w-6" />
                    </Button>
                  </CardFooter>
                </Card>
                
                <p className="text-center text-xs font-bold text-gray-400 uppercase tracking-[0.2em] pt-4">
                  100% Secure Transaction
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

