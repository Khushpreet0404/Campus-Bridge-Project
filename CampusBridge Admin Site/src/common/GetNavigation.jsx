import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import AppRegistrationIcon from "@mui/icons-material/AppRegistration";
import LocalMallIcon from "@mui/icons-material/LocalMall";
import LogoutIcon from "@mui/icons-material/Logout";
import PermContactCalendarIcon from "@mui/icons-material/PermContactCalendar";
import ListAltIcon from '@mui/icons-material/ListAlt';
import ChecklistRtlIcon from '@mui/icons-material/ChecklistRtl';

export const getNavigation = (user) => [
   
  // {
  //   segment: "",
  //   title: "Dashbaord",
  //   icon: <LocalMallIcon />,
  // },
  {
    segment: "allStudents",
    title: "All Students",
    icon: <ListAltIcon />,
  },
  {
    segment: "",
    title: "Verify Students",
    icon: <ChecklistRtlIcon />,
  },
  {
    kind: "divider",
  },

  ...(!user
    ? [
        {
          segment: "signin",
          title: "Sign In",
          icon: <AppRegistrationIcon />,
        },
      ]
    : [
        {
          segment: "addCollege",
          title: "Add College",
          icon: <FormatListBulletedIcon />,
        },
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
