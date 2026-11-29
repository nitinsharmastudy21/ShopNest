import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import AdminNavigation from "../admin/AdminNavigation";

const RequireAdmin = ({ children }) => {
    const { user } = useContext(AuthContext);

    if (user?.role !== "admin") {
        return <Navigate to="/admin/login" replace />;
    }

    return (
        <>
            <AdminNavigation />
            {children}
        </>
    );
};

export default RequireAdmin;
