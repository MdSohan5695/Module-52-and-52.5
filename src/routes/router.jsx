import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Home from "../components/Pages/Home";
import CategoryNews from "../components/Pages/CategoryNews";


const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeLayout,
    children:[
      {
        path:"",
        Component:Home
      },
        {
        path:"/category/:id",
        Component:CategoryNews,
        loader: () => fetch("/news.json")
      }
    ]
  },
  {
    path: "/*",
    element: <div>Error</div>,
  },

]);

export default router;