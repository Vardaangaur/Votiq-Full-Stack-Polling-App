import { 
  LuLayoutDashboard, 
  LuVote, 
  LuPlus, 
  LuBookmark, 
  LuLogOut, 
  LuChartColumnIncreasing
} from "react-icons/lu";

export const SIDE_MENU_DATA = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LuLayoutDashboard,
    path: "/dashboard",
  },
  {
    id: "my-polls",
    label: "My Polls",
    icon: LuVote,
    path: "/my-polls",
  },
  {
    id: "voted-polls",
    label: "Voted Polls",
    icon: LuVote,
    path: "/voted-polls",
  },
  {
    id: "create-poll",
    label: "Create Poll",
    icon: LuPlus,
    path: "/create-poll",
  },
  {
    id: "bookmarks",
    label: "Bookmarks",
    icon: LuBookmark,
    path: "/bookmarks",
  },
  {
    id: "logout",
    label: "Logout",
    icon: LuLogOut,
    action: "logout",
  },
];





export const POLL_TYPE = [
  {
    id: "01",
    label: "Yes / No",
    value: "yes/no",
  },
  {
    id: "02",
    label: "Single Choice",
    value: "single-choice",
    
  },
  {
    id: "03",
    label: "Rating",
    value: "rating",
  },
  {
    id: "04",
    label: "Image Based",
    value: "image-based",
  },
  {
    id: "05",
    label: "Open Ended",
    value: "open-ended",
  },
];