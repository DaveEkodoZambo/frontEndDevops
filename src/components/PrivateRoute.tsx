import { Navigate } from "react-router-dom";
import { useCRM } from "@/contexts/CRMContext";

export default function PrivateRoute({ children }: { children: JSX.Element }) {
    const { user } = useCRM();

    if (!user) return <Navigate to="/login" replace />;

    return children;
}
