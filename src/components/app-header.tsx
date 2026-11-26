import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchCart } from "@/store/slice/cartSlice";
import type { RootState } from "@/store";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { logout } from "@/store/slice/authSlice";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Menu,
  CircleDashed,
  User,
  LayoutGrid,
  ShoppingCart,
  LogOut,
  Package,
  type LucideIcon,
} from "lucide-react";

import { Icon } from "./icon";

export interface NavItem {
  title: string;
  href: string;
  icon?: LucideIcon | null;
  isActive?: boolean;
}

const LeftItem: NavItem[] = [
  {
    title: "Home",
    href: "/home",
    icon: CircleDashed,
  },
];

export function AppHeader() {
  const url = useLocation();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state: RootState) => state.auth);
  const { items } = useAppSelector((state: RootState) => state.cart);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (user) {
      dispatch(fetchCart());
    }
  }, [user, dispatch]);

  const handleLogout = () => {
    dispatch(logout());
  };

  const cartItemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  // Check if we are on the home page to determine initial transparency
  const isHomePage = url.pathname === "/" || url.pathname === "/home";

  return (
    <>
      <header 
        className={cn(
          "px-4 md:px-6 fixed top-0 w-full z-50 transition-all duration-300 border-b",
          isScrolled 
            ? "bg-white/80 backdrop-blur-md border-gray-100 py-2 shadow-sm" 
            : isHomePage 
              ? "bg-transparent border-transparent py-4" 
              : "bg-white/50 backdrop-blur-xl border-white/10 py-4"
        )}
      >
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between gap-4 font-inter">
          <div className="flex items-center gap-2">
            {/* Mobile Menu */}
            <div className="lg:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className={cn(
                      "mr-2 h-[34px] w-[34px]",
                      isScrolled || !isHomePage ? "text-gray-900" : "text-white"
                    )}
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="left"
                  className="bg-white flex h-full w-64 flex-col items-stretch justify-between"
                >
                  <SheetHeader className="flex justify-start text-left border-b pb-4">
                    <SheetTitle className="flex items-center space-x-2">
                      <CircleDashed className="h-6 w-6 text-green-600" />
                      <span className="font-black text-xl tracking-tight">CROPCONNECT</span>
                    </SheetTitle>
                    <SheetDescription className="sr-only">Mobile Navigation</SheetDescription>
                  </SheetHeader>
                  <div className="flex h-full flex-1 flex-col space-y-4 p-4">
                    <div className="flex h-full flex-col justify-between text-sm">
                      <div className="flex flex-col space-y-6 mt-4">
                        {LeftItem.map((item) => (
                          <Link
                            key={item.title}
                            to={item.href}
                            className="flex items-center space-x-3 font-bold text-gray-900 text-lg hover:text-green-600 transition-colors"
                          >
                            {item.icon && (
                              <Icon iconNode={item.icon} className="h-6 w-6" />
                            )}
                            <span>{item.title}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            <Link to="/home" className="flex items-center space-x-2 group">
              <div className="h-10 w-10 rounded-xl bg-green-600 flex items-center justify-center shadow-lg shadow-green-600/20 group-hover:scale-110 transition-transform">
                <CircleDashed className="h-6 w-6 text-white" />
              </div>
              <span className={cn(
                "text-2xl font-black tracking-tighter transition-colors",
                isScrolled || !isHomePage ? "text-gray-900" : "text-white"
              )}>
                CropConnect
              </span>
            </Link>
            
            {/* Desktop Navigation */}
            <div className="ml-10 hidden h-full items-center space-x-1 lg:flex">
                <div className="flex h-full items-stretch space-x-1">
                  {LeftItem.map((item, index) => (
                      <Link
                        key={index}
                        to={item.href}
                        className={cn(
                          "h-10 flex items-center px-4 font-bold rounded-xl transition-all duration-200",
                          isScrolled || !isHomePage 
                            ? url.pathname === item.href 
                              ? "bg-green-50 text-green-700" 
                              : "text-gray-600 hover:bg-gray-50"
                            : url.pathname === item.href
                              ? "bg-white/20 text-white"
                              : "text-white/80 hover:bg-white/10 hover:text-white"
                        )}
                      >
                        {item.title}
                      </Link>
                  ))}
                  
                  {user?.role === 'farmer' && (
                    <Link
                      to="/farmer/dashboard"
                      className={cn(
                        "h-10 flex items-center px-4 font-bold rounded-xl transition-all duration-200",
                        isScrolled || !isHomePage
                          ? "text-green-600 hover:bg-green-50"
                          : "text-green-400 hover:bg-green-500/20"
                      )}
                    >
                      <LayoutGrid className="mr-2 h-4 w-4" />
                      Dashboard
                    </Link>
                  )}
                </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {user && (
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "relative h-11 w-11 flex items-center justify-center p-0 rounded-xl transition-colors",
                  isScrolled || !isHomePage 
                    ? "text-gray-900 hover:bg-gray-100" 
                    : "text-white hover:bg-white/10"
                )}
                asChild
              >
                <Link to="/cart">
                  <div className="relative">
                    <ShoppingCart className="h-6 w-6" />
                    {cartItemCount > 0 && (
                        <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-green-600 text-[10px] font-black text-white shadow-lg ring-2 ring-white">
                        {cartItemCount}
                        </span>
                    )}
                  </div>
                </Link>
              </Button>
            )}

            <div className="flex items-center gap-2">
              {!user ? (
                <Link
                  to="/login"
                  className={cn(
                    "h-11 px-6 font-bold rounded-xl transition-all duration-300 flex items-center gap-2",
                    isScrolled || !isHomePage
                      ? "bg-gray-900 text-white hover:bg-gray-800 shadow-md"
                      : "bg-white text-gray-900 hover:bg-gray-100 shadow-xl"
                  )}
                >
                  <User className="h-4 w-4" />
                  Sign In
                </Link>
              ) : (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className={cn(
                        "h-11 px-3 flex items-center gap-3 rounded-xl transition-colors",
                        isScrolled || !isHomePage 
                          ? "text-gray-900 hover:bg-gray-100" 
                          : "text-white hover:bg-white/10"
                      )}
                    >
                      <div className="h-8 w-8 rounded-lg bg-green-600 flex items-center justify-center text-xs font-black text-white">
                        {user.name.charAt(0)}
                      </div>
                      <span className="hidden sm:inline-block font-bold max-w-[100px] truncate">{user.name}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-64 mt-3 rounded-2xl shadow-2xl border-gray-100 p-2">
                    <DropdownMenuLabel className="font-normal px-4 py-3">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-black leading-none text-gray-900">{user.name}</p>
                        <p className="text-xs leading-none text-gray-400 font-medium">{user.email}</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator className="mx-2" />
                    <DropdownMenuItem asChild className="cursor-pointer rounded-xl py-3 focus:bg-green-50 focus:text-green-700">
                      <Link to="/profile" className="w-full flex items-center font-bold">
                        <User className="mr-3 h-4 w-4" />
                        <span>Profile Settings</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild className="cursor-pointer rounded-xl py-3 focus:bg-green-50 focus:text-green-700">
                      <Link to="/orders" className="w-full flex items-center font-bold">
                        <Package className="mr-3 h-4 w-4" />
                        <span>My Orders</span>
                      </Link>
                    </DropdownMenuItem>

                    {user.role === 'farmer' && (
                      <DropdownMenuItem asChild className="cursor-pointer rounded-xl py-3 focus:bg-green-50 focus:text-green-700">
                        <Link to="/farmer/dashboard" className="w-full flex items-center text-green-600 font-bold">
                          <LayoutGrid className="mr-3 h-4 w-4" />
                          <span>Farmer Dashboard</span>
                        </Link>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator className="mx-2" />
                    <DropdownMenuItem 
                      onClick={handleLogout}
                      className="cursor-pointer rounded-xl py-3 text-red-600 focus:bg-red-50 focus:text-red-700 font-bold"
                    >
                      <LogOut className="mr-3 h-4 w-4" />
                      <span>Sign Out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

