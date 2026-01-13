import { Navigate } from "react-router-dom";
import { isAdmin } from "../utils/auth";

const AdminRoute = ({ children }) => {
  if (!isAdmin()) {
    alert("Admin access only");
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default AdminRoute;
