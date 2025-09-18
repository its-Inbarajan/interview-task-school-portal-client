import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/auth-context";
import Loading from "../components/ui/loading";
export const ProtectedRoute = ({ allowedRole }: { allowedRole: string[] }) => {
  const { user, checkAccess, loading } = useAuth();
  if (loading) {
    return (
      <div className="h-screen bg-black flex justify-center items-center ">
        <Loading className="size-5" />
      </div>
    );
  }
  if (!checkAccess || !allowedRole.includes(user?.role as string)) {
    return <Navigate to={"/"} replace />;
  }
  return <Outlet />;
};
