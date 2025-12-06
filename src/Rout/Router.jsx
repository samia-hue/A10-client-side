import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import HomeLayout from "../Home/HomeLayout";
import Plants from "../Pages/Plants";
import PlantsDetails from "../Pages/PlantsDetails";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import MyProfile from "../Pages/MyProfile";
import AddService from "../Pages/AddService";


const router = createBrowserRouter([
  {
    path: "/",
    Component:HomeLayout,
    children:[{
        index:true,
        Component:Home,
    },
    {
      path:"plants",
      Component:Plants,
    },
    {
      path:"plants/:id",
      element:
        <PlantsDetails></PlantsDetails>
      
    },
    {
      path:"/login",
      element:<Login></Login>
    },
    {
      path:"/register",
      element:<Register></Register>
    },
    {
      path:"profile",
      element:<MyProfile></MyProfile>
    },
    {
      path:'/add-services',
      element:<AddService></AddService>
    }
  
  ]
  },
]);

export default router;