
import{ createBrowserRouter,RouterProvider } from "react-router-dom"
import { AppLaout } from "./component/AppLaout";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { County } from "./pages/County";
import { ErrorPage } from "./pages/ErrorPage";
import { Countyondetals } from "./component/Countyondetals";


const router = createBrowserRouter([
  {
    path:"/",
    element: <AppLaout />,
    errorElement: <ErrorPage />,
    children:[
      {
        path:"/",
        element:<Home />
      },
      {
        path:"about",
        element:<About />
      },
      {
        path:"contact",
        element:<Contact />
      },
      {
        path:"county",
        element:<County />
      },
      {
        path:"county/:id",
        element:<Countyondetals />
      }

    ]
  }
  
]);

export const App = () => {
    return(<>
        <RouterProvider router={router}/>
    </>)
}