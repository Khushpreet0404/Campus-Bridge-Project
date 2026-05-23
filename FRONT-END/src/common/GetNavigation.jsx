import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import ChatIcon from "@mui/icons-material/Chat";
import FavoriteIcon from "@mui/icons-material/Favorite";
import AppRegistrationIcon from "@mui/icons-material/AppRegistration";
import LocalMallIcon from "@mui/icons-material/LocalMall";
import SellIcon from "@mui/icons-material/Sell";
import DashboardIcon from "@mui/icons-material/Dashboard";
import LogoutIcon from "@mui/icons-material/Logout";
import PermContactCalendarIcon from "@mui/icons-material/PermContactCalendar";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";

export const getNavigation = (user) => [
  {
    segment: "",
    title: "Dashboard",
    icon: <DashboardIcon />,
  },
  {
    segment: "products",
    title: "Products",
    icon: <LocalMallIcon />,
  },
  {
    segment: "wishlist",
    title: "Wishlist",
    icon: <FavoriteIcon />,
  },
  {
    segment: "order",
    title: "Orders",
    icon: <SellIcon />,
  },
  // {
  //   segment: "chats",
  //   title: "Chats",
  //   icon: <ChatIcon />,
  // },
  {
    kind: "divider",
  },
  {
    segment: "addProduct",
    title: "Add Product",
    icon: <AddShoppingCartIcon />,
  },
  {
    segment: "mylisting",
    title: "My Listing",
    icon: <FormatListBulletedIcon />,
  },

  ...(!user
    ? [
        {
          segment: "register",
          title: "Register",
          icon: <AppRegistrationIcon />,
        },
      ]
    : [
        {
          segment: "myProfile",
          title: "Profile",
          icon: <PermContactCalendarIcon />,
        },
        {
          segment: "signout",
          title: "Sign Out",
          icon: <LogoutIcon />,
        },
      ]),
];
