import {
  Layers,
  Home,
  Server,
  MessageCircle,
  Circle,
  Users,
  BookOpen,
  UserCheck,
  MapPin,
} from "react-feather";
import "../../../src/App.css";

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
      {
        id: "CourseFeature",
        title: <span className="fs-4">ویژگی های دوره</span>,
        icon: <BookOpen size={20} />,
        children: [
          {
            id: "CourseGroupPage",
            title: "گروه دوره ها",
            icon: <Circle size={12} />,
            navLink: "/CourseGroupPage",
          },
          {
            id: "CourseLevelPage",
            title: "سطح دوره",
            icon: <Circle size={12} />,
            navLink: "/CourseLevelPage",
          },

          {
            id: "StatusListPage",
            title: "لیست وضعیت دوره",
            icon: <Circle size={12} />,
            navLink: "/StatusListPage",
          },

          {
            id: "TechnologyListPage",
            title: "لیست تکنولوژی دوره",
            icon: <Circle size={12} />,
            navLink: "/TechnologyListPage",
          },
          {
            id: "TermPage",
            title: "لیست ترم های دوره",
            icon: <Circle size={12} />,
            navLink: "/TermPage",
          },
        ],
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
    id: "Mentors",
    title: <span className="fs-4">مدیریت منتور</span>,
    icon: <UserCheck size={20} />,
    // navLink: "/sample",
    children: [
      {
        id: "CourseAssistancePage",
        title: <span className="fs-4">لیست منتور ها </span>,
        icon: <Circle size={12} />,
        navLink: "/CourseAssistancePage",
      },

      {
        id: "AssistanceWorkPage",
        title: <span className="fs-4">لیست کار منتور ها</span>,
        icon: <Circle size={12} />,
        navLink: "/AssistanceWorkPage",
      },
    ],
  },
  {
    id: "location",
    title: <span className="fs-4">مدیریت محل برگزاری</span>,
    icon: <MapPin size={20} />,
    // navLink: "/sample",
    children: [
      {
        id: "BuildingPage",
        title: <span className="fs-4">لیست ساختمان</span>,
        icon: <Circle size={12} />,
        navLink: "/BuildingPage",
      },

      {
        id: "DepartmentPage",
        title: <span className="fs-4">لیست دپارتمان</span>,
        icon: <Circle size={12} />,
        navLink: "/DepartmentPage",
      },

      {
        id: "ClassRoomPage",
        title: <span className="fs-4">لیست کلاس</span>,
        icon: <Circle size={12} />,
        navLink: "/ClassRoomPage",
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
