import { Outlet, Link } from "react-router-dom";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

export const Layout = () => {
  return (
    <>
      <Header isLogin={true} />
      <nav>
        <Link to="/">Home</Link> | <Link to="/blog">Blog</Link>
      </nav>

      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};
