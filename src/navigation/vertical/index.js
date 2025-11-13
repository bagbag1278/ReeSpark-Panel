import {
  Layers,
  Home,
  Server,
  MessageCircle,
  Circle,
  Users,
} from "react-feather";

export default [
  {
    id: "home",
    title: <span className="fs-4">خانه</span>,
    icon: <Home size={20} />,
    navLink: "/home",
  },
  {
    id: "UserPage",
    title: <span className="fs-4">مدیریت کاربر</span>,
    icon: <Users size={20} />,
    navLink: "/UserPage",
  },
  {
    id: "secondPage",
    title: <span className="fs-4"> مدیریت دوره ها</span>,
    icon: <Layers size={20} />,
    children: [
      {
        id: "invoiceList",
        title: <span className="fs-4">لیست دوره ها</span>,
        icon: <Circle size={12} />,
        navLink: "/CourseList",
      },
      {
        id: "addCourse",
        title: <span className="fs-4">افزودن دوره</span>,
        icon: <Circle size={12} />,
        navLink: "/addCourse",
      },
      {
        id: "ReservedCourse",
        title: <span className="fs-4">دوره های رزرو شده</span>,
        icon: <Circle size={12} />,
        navLink: "/ReservedCourse",
      },
      {
        id: "PaymentList",
        title: <span className="fs-4">لیست پرداخت</span>,
        icon: <Circle size={12} />,
        navLink: "/PaymentList",
      },
    ],
  },
  {
    id: "mgBlog",
    title: <span className="fs-4">مدیریت خبر</span>,
    icon: <Server size={20} />,
    children: [
      {
        id: "BlogList",
        title: <span className="fs-4">لیست خبر ها</span>,
        icon: <Circle size={12} />,
        navLink: "/mgBlog",
      },
      {
        id: "AddBlog",
        title: <span className="fs-4">افزودن خبر</span>,
        icon: <Circle size={12} />,
        navLink: "/AddBlog",
      },
    ],
  },

  {
    id: "Comment",
    title: <span className="fs-4">لیست کامنت</span>,
    icon: <MessageCircle size={20} />,
    navLink: "/Comment",
  },
];
