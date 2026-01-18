import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import { Layout } from "./routes/Layout";
import { Home } from "./routes/Home";
import { BlogList } from "./routes/BlogList";
import { BlogView } from "./routes/BlogView";
import { Login } from "./routes/Login";
import { GlobalAlert } from "./components/GlobalAlert";

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/blog",
        element: <BlogList />,
      },
      {
        path: "/blog/:id",
        element: <BlogView />,
      },
    ],
  },
]);

export default function App() {
  return (
    <>
      <GlobalAlert />
      <RouterProvider router={router} />
    </>
  );
}
