import { Navigate, Route, Routes } from "react-router";

import Login from "../pages/auth/Login";
import HomePage from "../pages/user/HomePage";
import AdminRoutes from "./admin.routes";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/admin/*" element={<AdminRoutes />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;