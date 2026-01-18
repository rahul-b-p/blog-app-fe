import { NavLink, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import type { HeaderProps } from "@/interfaces/header";
import { clearToken } from "@/utils/auth.utils";

export const Header = ({ isLogin }: HeaderProps) => {
  const navigate = useNavigate();
  const navigateToLogin = () => {
    navigate("/login");
  };
  const handleLogout = () => {
    clearToken();
  };
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <h2 className="text-lg font-semibold">Blog App</h2>

        <nav className="flex gap-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "font-semibold text-blue-600"
                : "text-gray-700 hover:text-blue-600"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/blog"
            className={({ isActive }) =>
              isActive
                ? "font-semibold text-blue-600"
                : "text-gray-700 hover:text-blue-600"
            }
          >
            Blog
          </NavLink>
          {!isLogin ? (
            <Button onClick={navigateToLogin}>Login</Button>
          ) : (
            <Button onClick={handleLogout}>Logout</Button>
          )}
        </nav>
      </div>
    </header>
  );
};
