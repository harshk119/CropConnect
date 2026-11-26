import React from 'react';
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import InputComponent from '@/components/input-component';
import SelectInput from '@/components/select-input';
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import type { RootState } from "@/store";
import { registerUser } from "@/store/slice/authSlice";
import { ArrowLeft, CircleDashed, ShieldCheck, Leaf, Star } from "lucide-react";

type SignupProps = {
    role: string,
    name: string,
    email: string,
    password: string,
    c_password: string
}

const Signup = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const { registerLoading } = useAppSelector((state: RootState) => state.auth);

    const [data, setData] = React.useState<SignupProps>({
        role: '',
        name: '',
        email: '',
        password: '',
        c_password: ''
    });

    const handleSignup = async () => {
        if (!data.name || !data.email || !data.password || !data.role) {
            alert("Please fill all required fields");
            return;
        }

        if (data.password !== data.c_password) {
            alert("Passwords do not match!");
            return;
        }

        try {
            const resultAction = await dispatch(
                registerUser({
                    name: data.name,
                    email: data.email,
                    password: data.password,
                    role: data.role,
                })
            );

            if (registerUser.fulfilled.match(resultAction)) {
                alert("Registered successfully!");
                navigate("/login");
            } else {
                alert(resultAction.payload || "Registration failed");
            }
        } catch (error) {
            console.error(error);
            alert("Something went wrong during signup.");
        }
    }

    return (
        <div className="min-h-screen w-full flex bg-white font-inter overflow-hidden">
            {/* Left Side - Form Area */}
            <div className="w-full lg:w-1/2 flex items-center justify-center bg-slate-50 relative p-8 py-20 overflow-y-auto">
                {/* Back Button for non-desktop */}
                <Button 
                    variant="ghost" 
                    className="absolute top-8 left-8 text-gray-400 hover:text-green-600 font-black flex items-center gap-2 lg:hidden"
                    onClick={() => navigate("/")}
                >
                    <ArrowLeft className="h-4 w-4" /> Back
                </Button>
                
                <Button 
                    variant="ghost" 
                    className="absolute top-8 left-8 text-gray-400 hover:text-green-600 font-black flex items-center gap-2 hidden lg:flex"
                    onClick={() => navigate("/")}
                >
                    <ArrowLeft className="h-4 w-4" /> Back to Home
                </Button>

                <div className="w-full max-w-[480px] space-y-10 animate-in fade-in zoom-in-95 duration-700">
                    <div className="space-y-3">
                        <h2 className="text-4xl font-black text-gray-900 tracking-tight">Create Account</h2>
                        <p className="text-gray-500 font-medium tracking-wide">Join thousands of farmers and consumers today.</p>
                    </div>

                    <div className="space-y-6">
                        <div className="space-y-5">
                            <SelectInput
                                label="Join As"
                                placeholder="What is your role?"
                                onChange={(value) => setData({ ...data, role: value })}
                                defaultValue={data.role}
                                options={[
                                    { label: 'Independent Farmer (Seller)', value: 'farmer' },
                                    { label: 'Community Consumer (Buyer)', value: 'customer' },
                                ]}
                            />

                            <InputComponent
                                type='text'
                                label='Full Name'
                                showLabel={true}
                                value={data.name}
                                placeholder="Enter your full name"
                                onChange={(value) => setData({ ...data, name: value })}
                            />

                            <InputComponent
                                type='email'
                                label='Email Address'
                                showLabel={true}
                                value={data.email}
                                placeholder="name@example.com"
                                onChange={(value) => setData({ ...data, email: value })}
                            />

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <InputComponent
                                    type='password'
                                    label='Password'
                                    showLabel={true}
                                    value={data.password}
                                    placeholder="••••••••"
                                    onChange={(value) => setData({ ...data, password: value })}
                                />
                                <InputComponent
                                    type='password'
                                    label='Confirm'
                                    showLabel={true}
                                    value={data.c_password}
                                    placeholder="••••••••"
                                    onChange={(value) => setData({ ...data, c_password: value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <Button 
                                className="w-full py-7 text-lg font-black bg-green-600 hover:bg-green-700 text-white rounded-2xl shadow-xl shadow-green-600/25 transition-all transform active:scale-[0.98]" 
                                onClick={handleSignup} 
                                disabled={registerLoading}
                            >
                                {registerLoading ? "Creating..." : "Create Free Account"}
                            </Button>

                            <div className="flex items-center justify-center text-sm font-medium text-gray-500">
                                Already have an account? 
                                <Link to="/login" className="ml-2 text-green-600 font-black hover:text-green-700 transition-colors">
                                    Sign In here
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-center items-center gap-6 pt-10 border-t border-gray-200">
                        <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            <ShieldCheck className="h-3 w-3 text-green-500" /> Secure SSL
                        </div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            <Leaf className="h-3 w-3 text-green-500" /> Private Data
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Branding Area (Hidden on mobile) */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-green-900 border-l border-white/10">
                <img 
                    src="/assets/auth-bg.png" 
                    alt="Morning Harvest" 
                    className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105 animate-subtle-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-green-950/80 via-green-900/40 to-transparent" />
                
                <div className="relative z-10 w-full h-full flex flex-col p-16 justify-between text-right">
                    <div className="flex items-center justify-end space-x-3 group">
                        <span className="text-2xl font-black tracking-tighter text-white">CropConnect</span>
                        <div className="h-12 w-12 rounded-2xl bg-white/10 backdrop-blur-xl flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform">
                            <CircleDashed className="h-7 w-7 text-white" />
                        </div>
                    </div>

                    <div className="space-y-6 animate-in fade-in slide-in-from-right-10 duration-1000">
                        <div className="flex items-center justify-end space-x-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 ml-auto w-fit">
                            <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                            <span className="text-sm font-bold text-white uppercase tracking-widest">#1 FARMER HUB</span>
                        </div>
                        <h1 className="text-6xl font-black text-white leading-tight">
                            Build Your <br />
                            <span className="text-green-400">Green Future.</span>
                        </h1>
                        <p className="text-xl text-green-50/80 leading-relaxed max-w-md ml-auto">
                            "Transparency for farmers, quality for customers. Join the most trusted agricultural network in the region."
                        </p>
                    </div>

                    <div className="text-white/40 text-[10px] font-bold uppercase tracking-[0.3em]">
                        © 2026 DE PROJECT MARKET • EMPOWERING LOCAL HARVESTS
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Signup


