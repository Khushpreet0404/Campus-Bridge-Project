import Layout from "./common/Layout";
import { createBrowserRouter, RouterProvider } from "react-router-dom";


import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Logout from "./pages/Logout";
import Profile from "./pages/Profile";
import AllStudents from "./pages/AllStudents";
import AddCollege from "./pages/AddCollege";
import Verify from "./pages/Verify";
import Dashboards from "./pages/Dashboards";
import NotFound from "./pages/NotFound";
import SignIn from "./pages/SignIn";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "*",
          element: <NotFound />,
        },
        // {
        //   path: "",
        //   element: <Dashboards />,
        // },
        {
          element: <ProtectedRoute />, // Parent wrapper for protected route
          children: [
            {
              path: "allStudents",
              element: <AllStudents />,
            },
            {
              path: "",
              element: <Verify />,
            },
            {
              path: "addCollege",
              element: <AddCollege />,
            },
            {
              path: "signout",
              element: <Logout />,
            },
            {
              path: "myProfile",
              element: <Profile />,
            },
          ],
        },
        {
          path: "signin",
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
