import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "@/store/hooks";
import type { RootState } from "@/store";

export default function PublicRoute() {
  const { isAuthenticated, sessionLoading, user } = useAppSelector((state: RootState) => state.auth);

  if (sessionLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-2">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
          <p className="text-sm font-medium text-gray-500">Checking auth state...</p>
        </div>
      </div>
    );
  }

  // Redirect users to their specific dashboard based on role, or fallback to farmer dashboard
  if (isAuthenticated) {
    const redirectPath = user?.role === "farmer" ? "/farmer/dashboard" : "/farmer/dashboard";
    return <Navigate to={redirectPath} replace />;
  }

  return <Outlet />;
}
