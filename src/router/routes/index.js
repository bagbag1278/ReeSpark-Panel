// ** React Imports
import { Fragment, lazy, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
// ** Layouts
import BlankLayout from "@layouts/BlankLayout";
import VerticalLayout from "@src/layouts/VerticalLayout";
import HorizontalLayout from "@src/layouts/HorizontalLayout";
import LayoutWrapper from "@src/@core/layouts/components/layout-wrapper";

// ** Route Components
import PublicRoute from "@components/routes/PublicRoute";

// ** Utils
import { isObjEmpty } from "@utils";
import { getItem } from "../../core/services/storage/storage.api";
import PaymentList from "../../pages/PaymentList";
import NewsDetailPage from "../../pages/NewsDetailPage";

const getLayout = {
  blank: <BlankLayout />,
  vertical: <VerticalLayout />,
  horizontal: <HorizontalLayout />,
};

// ** Document title
const TemplateTitle = "%s - Vuexy React Admin Template";

// ** Default Route
const DefaultRoute = "/home";
const Home = lazy(() => import("../../pages/Home"));
const CourseDetailPage = lazy(() => import("../../pages/CourseDetailPage"));
const UserDetailsPage = lazy(() => import("../../pages/UserDetailsPage"));
const CourseReserve = lazy(() => import("../../pages/CourseReserve"));
const ManegBlog = lazy(() => import("../../pages/ManegBlog"));
const AddBlog = lazy(() => import("../../pages/AddBlog"));
const Comment = lazy(() => import("../../pages/Comment"));
const AddCourse = lazy(() => import("../../pages/AddCourse"));
const MgUser = lazy(() => import("../../pages/MgUser"));
const SecondPage = lazy(() => import("../../pages/SecondPage"));
const Login = lazy(() => import("../../pages/Login"));
const Register = lazy(() => import("../../pages/Register"));
const ForgotPassword = lazy(() => import("../../pages/ForgotPassword"));
const Error = lazy(() => import("../../pages/Error"));
const Sample = lazy(() => import("../../pages/Sample"));
const CourseAssistancePage = lazy(() =>
  import("../../pages/CourseAssistancePage")
);
const DepartmentPage = lazy(() => import("../../pages/DepartmentPage"));
const BuildingPage = lazy(() => import("../../pages/BuildingPage"));
const StatusListPage = lazy(() => import("../../pages/StatusListPage"));
const CourseGroupPage = lazy(() => import("../../pages/CourseGroupPage"));
const CourseLevelPage = lazy(() => import("../../pages/CourseLevelPage"));
// ** Merge Routes
const Routes = [
  {
    path: "/",
    index: true,
    element: <Navigate replace to={DefaultRoute} />,
  },
  {
    path: "/home",
    element: <Home />,
  },
  {
    path: "/UserPage",
    element: <MgUser />,
  },
  {
    path: "/UserPage/:id",
    element: <UserDetailsPage />,
  },
  {
    path: "/CourseList",
    element: <SecondPage />,
  },
  {
    path: "/AddCourse",
    element: <AddCourse />,
  },
  {
    path: "/ReservedCourse",
    element: <CourseReserve />,
  },
  {
    path: "/PaymentList",
    element: <PaymentList />,
  },
  {
    path: "/CourseListPage/:id",
    element: <CourseDetailPage />,
  },
  {
    path: "/mgBlog",
    element: <ManegBlog />,
  },
  {
    path: "/AddBlog",
    element: <AddBlog />,
  },
  {
    path: "/NewsListPage/:id",
    element: <NewsDetailPage />,
  },
  {
    path: "/CourseGroupPage",
    element: <CourseGroupPage />,
  },
  {
    path: "/CourseLevelPage",
    element: <CourseLevelPage />,
  },
  {
    path: "/StatusListPage",
    element: <StatusListPage />,
  },
  {
    path: "/CourseAssistancePage",
    element: <CourseAssistancePage />,
  },
    {
    path: "/BuildingPage",
    element: <BuildingPage />,
  },
    {
    path: "/DepartmentPage",
    element: <DepartmentPage />,
  },
  {
    path: "/Comment",
    element: <Comment />,
  },
  {
    path: "/login",
    element: <Login />,
    meta: {
      layout: "blank",
    },
  },
  {
    path: "/register",
    element: <Register />,
    meta: {
      layout: "blank",
    },
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
    meta: {
      layout: "blank",
    },
  },
  {
    path: "/error",
    element: <Error />,
    meta: {
      layout: "blank",
    },
  },
  {
    path: "*",
    element: <Error />,
    meta: {
      layout: "blank",
    },
  },
];

const getRouteMeta = (route) => {
  if (isObjEmpty(route.element.props)) {
    if (route.meta) {
      return { routeMeta: route.meta };
    } else {
      return {};
    }
  }
};

// ** Return Filtered Array of Routes & Paths
const MergeLayoutRoutes = (layout, defaultLayout) => {
  const token = getItem("token");
  const navigate = useNavigate();
  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);
  const LayoutRoutes = [];

  if (Routes) {
    Routes.filter((route) => {
      let isBlank = false;
      // ** Checks if Route layout or Default layout matches current layout
      if (
        (route.meta && route.meta.layout && route.meta.layout === layout) ||
        ((route.meta === undefined || route.meta.layout === undefined) &&
          defaultLayout === layout)
      ) {
        const RouteTag = PublicRoute;

        // ** Check for public or private route
        if (route.meta) {
          route.meta.layout === "blank" ? (isBlank = true) : (isBlank = false);
        }
        if (route.element) {
          const Wrapper =
            // eslint-disable-next-line multiline-ternary
            isObjEmpty(route.element.props) && isBlank === false
              ? // eslint-disable-next-line multiline-ternary
                LayoutWrapper
              : Fragment;

          route.element = (
            <Wrapper {...(isBlank === false ? getRouteMeta(route) : {})}>
              <RouteTag route={route}>{route.element}</RouteTag>
            </Wrapper>
          );
        }

        // Push route to LayoutRoutes
        LayoutRoutes.push(route);
      }
      return LayoutRoutes;
    });
  }
  return LayoutRoutes;
};

const getRoutes = (layout) => {
  const defaultLayout = layout || "vertical";
  const layouts = ["vertical", "horizontal", "blank"];

  const AllRoutes = [];

  layouts.forEach((layoutItem) => {
    const LayoutRoutes = MergeLayoutRoutes(layoutItem, defaultLayout);

    AllRoutes.push({
      path: "/",
      element: getLayout[layoutItem] || getLayout[defaultLayout],
      children: LayoutRoutes,
    });
  });
  return AllRoutes;
};

export { DefaultRoute, TemplateTitle, Routes, getRoutes };
