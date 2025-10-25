import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import HomeLayout from "../Home/HomeLayout";

const router = createBrowserRouter([
  {
    path: "/",
    Component:HomeLayout,
    children:[{
        index:true,
        path:"/home",
        Component:Home,
    },
    {
      path:"/plants"

    },
    {
      path:"/profile"
    }
  
  ]
  },
]);

export default router;