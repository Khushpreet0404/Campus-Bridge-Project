import { AppProvider, DashboardLayout } from "@toolpad/core";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

import FilterVintageIcon from '@mui/icons-material/FilterVintage';

import { getNavigation } from "./GetNavigation.jsx";
import { useAuth } from "../context/AuthContext.jsx";



function Layout() {

  const {user} = useAuth()
  const Navigation = getNavigation(user)
  const location = useLocation();
  const navigate = useNavigate();

  const router = {
    pathname: location.pathname,
    navigate: (path) => navigate(path),
  };

  return (
    <AppProvider
      navigation={Navigation}
      router={router}
      branding={{
        logo: <FilterVintageIcon/>,
        title: "CampusBridge - Admin Site",
      }}
    >
      <DashboardLayout>
        <Outlet />
      </DashboardLayout>
    </AppProvider>
  );
}

export default Layout;
