import React from "react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import InputComponent from "@/components/input-component";
import SelectInput from "@/components/select-input";
import { useAppDispatch } from "@/store/hooks";
import { loginUser } from "@/store/slice/authSlice";
import { ArrowLeft, CircleDashed, Leaf, ShieldCheck, Star } from "lucide-react";

type LoginProps = {
  role: string;
  email: string;
  password: string;
};

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [loading, setLoading] = React.useState(false);

  const [data, setData] = React.useState<LoginProps>({
    role: "",
    email: "",
    password: "",
  });

  const handleLogin = async () => {
    if (!data.role || !data.email || !data.password) {
      alert("Please fill all fields");
      return;
    }
    
    setLoading(true);
    try {
      const resultAction = await dispatch(
        loginUser({
          email: data.email,
          password: data.password,
          role: data.role,
        })
      );

      if (loginUser.fulfilled.match(resultAction)) {
        const loggedInUser = resultAction.payload?.user;
        if (loggedInUser?.role === "farmer") {
          navigate("/farmer");
        } else {
          navigate("/home");
        }
      } else {
        alert(resultAction.payload || "Login failed");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong during login.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-white font-inter overflow-hidden">
      {/* Left Side - Image & Branding (Hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-green-900">
        <img 
          src="/assets/auth-bg.png" 
          alt="Fresh Produce" 
          className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105 animate-subtle-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-green-950 via-green-900/40 to-transparent" />
        
        <div className="relative z-10 w-full h-full flex flex-col p-16 justify-between">
          <Link to="/" className="flex items-center space-x-3 group w-fit">
            <div className="h-12 w-12 rounded-2xl bg-white/10 backdrop-blur-xl flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform">
              <CircleDashed className="h-7 w-7 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-white">CropConnect</span>
          </Link>

          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-10 duration-1000">
            <div className="flex items-center space-x-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 w-fit">
              <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
              <span className="text-sm font-bold text-white uppercase tracking-widest">voted #1 in freshness</span>
            </div>
            <h1 className="text-6xl font-black text-white leading-tight">
              Eat Healthy. <br />
              <span className="text-green-400">Support Farmers.</span>
            </h1>
            <p className="text-xl text-green-50/80 leading-relaxed max-w-md">
              "Connecting the roots of our land to the heart of your home. Sign in to access the freshest harvest of the season."
            </p>
          </div>

          <div className="flex items-center space-x-8 text-white/60 text-sm font-bold uppercase tracking-widest">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-green-400" /> Certified Organic
            </div>
            <div className="flex items-center gap-2">
              <Leaf className="h-5 w-5 text-green-400" /> Direct Trade
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-slate-50 relative p-8">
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
          className="absolute top-8 right-8 text-gray-400 hover:text-green-600 font-black flex items-center gap-2 hidden lg:flex"
          onClick={() => navigate("/")}
        >
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Button>

        <div className="w-full max-w-[420px] space-y-10 animate-in fade-in zoom-in-95 duration-700">
          <div className="space-y-3">
            <h2 className="text-4xl font-black text-gray-900 tracking-tight">Sign In</h2>
            <p className="text-gray-500 font-medium">Please enter your details to continue.</p>
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <SelectInput
                label="Login As"
                placeholder="Select your role"
                onChange={(value) => setData({ ...data, role: value })}
                defaultValue={data.role}
                options={[
                  { label: "Independent Farmer", value: "farmer" },
                  { label: "Community Customer", value: "customer" },
                ]}
              />

              <InputComponent
                type="email"
                label="Email Address"
                showLabel={true}
                value={data.email}
                placeholder="name@example.com"
                onChange={(value) => setData({ ...data, email: value })}
              />

              <div className="space-y-2">
                <InputComponent
                  type="password"
                  label="Password"
                  showLabel={true}
                  value={data.password}
                  placeholder="••••••••"
                  onChange={(value) => setData({ ...data, password: value })}
                />
                <div className="flex justify-end">
                  <Button variant="link" className="text-sm font-bold text-green-600 p-0 h-auto hover:text-green-700">
                    Forgot Password?
                  </Button>
                </div>
              </div>
            </div>

            <Button 
              className="w-full py-7 text-lg font-black bg-green-600 hover:bg-green-700 text-white rounded-2xl shadow-xl shadow-green-600/25 transition-all transform active:scale-[0.98]" 
              onClick={handleLogin}
              disabled={loading}
            >
              {loading ? "Verifying..." : "Sign In"}
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-200"></span>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-slate-50 px-4 text-gray-400 font-bold tracking-widest">Or continue with</span>
              </div>
            </div>

            <div className="flex items-center justify-center text-sm font-medium text-gray-500">
              New to our platform? 
              <Link to="/signup" className="ml-2 text-green-600 font-black hover:text-green-700 transition-colors">
                Join now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;


