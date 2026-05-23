import Layout from "./common/Layout";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Chats from "./pages/Chats";
import Dashboard from "./pages/Dashboard";
import MyListing from "./pages/MyListing";
import Products from "./pages/Products";
import Register from "./pages/Register";
import Wishlist from "./pages/Wishlist";
import Notfound from "./pages/Notfound";
import Order from "./pages/Order";
import SignIn from "./pages/SignIn";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Logout from "./pages/Logout";
import Profile from "./pages/Profile";
import AddProduct from "./pages/AddProduct";
import ProductDetails from "./pages/ProductDetails";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Dashboard />,
        },
        {
          path: "/products",
          element: <Products />,
        },
        {
          path: "/product/:id",
          element: <ProductDetails />,
        },
        {
          path: "*",
          element: <Notfound />,
        },
        {
          element: <ProtectedRoute />, // Parent wrapper for protected route
          children: [
            {
              path: "/chats",
              element: <Chats />,
            },
            {
              path: "/mylisting",
              element: <MyListing />,
            },
            {
              path: "/wishlist",
              element: <Wishlist />,
            },
            {
              path: "/order",
              element: <Order />,
            },
            {
              path: "/addProduct",
              element: <AddProduct />,
            },
            {
              path: "/signout",
              element: <Logout />,
            },
            {
              path: "myProfile",
              element: <Profile />,
            },
          ],
        },
        {
          path: "/register",
          element: <Register />,
        },
        {
          path: "/signin",
          element: <SignIn />,
        },
      ],
    },
  ]);

  return (
    <>
      <>
        <ToastContainer
          position="top-right"
          autoClose={2500}
          hideProgressBar={false}
          newestOnTop={true}
          closeOnClick
          pauseOnHover
          draggable
          theme="dark"
        />
        {/* your routes */}
      </>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </>
  );
}

export default App;
