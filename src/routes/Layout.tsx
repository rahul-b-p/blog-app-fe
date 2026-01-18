import { Outlet } from "react-router-dom";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { authEvent, isAuthenticated } from "@/utils/auth.utils";
import { useEffect, useState } from "react";

export const Layout = () => {
  const [isLogin, setIsLogin] = useState(isAuthenticated());

  useEffect(() => {
    const handler = () => setIsLogin(isAuthenticated());
    authEvent.addEventListener("auth-change", handler);

    return () => authEvent.removeEventListener("auth-change", handler);
  }, []);

  return (
    <>
      <Header isLogin={isLogin} />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};
