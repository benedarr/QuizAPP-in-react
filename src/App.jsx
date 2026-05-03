// import rr dom
import { createBrowserRouter, RouterProvider} from "react-router-dom";

//Layouts
import MainLayout from "./layout/MainLayout";

//pages
import ErrorPage from "./pages/ErrorPage"
import Home from './pages/Home'
import Quiz from './pages/Quiz'
function App() {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
          index:true,
          element: <Home/>,
        },
        {
          path:"/quiz/:title",
          element:<Quiz/>,
        }
      ]
    }
  ])
  return <RouterProvider router= {router}/>
}

export default App