import { RouteObject, useRoutes } from "react-router-dom";
import UserLayout from "@/layout/user/layout";
import Dashboard from '../components/Dashboard';
import Transfer from '../components/Transfer';
import Home from "@/pages/home";
import Contact from "@/pages/contact";
import Blog from "@/pages/blog";

export default () => {
  const commonRoutes = [
    { path: "/", element: <Home /> },
    { path: "/contact", element: <Contact /> },
    { path: "/blog", element: <Blog /> },
  ];

  const element = useRoutes([
    ...commonRoutes.map((route: RouteObject) => {
      return {
        ...route,
        element: (
          <div>
            {route.element}
          </div>
        ),
      };
    }),
  ]);

  return <> {element} </>;
};
