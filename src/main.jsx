import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import './index.css'
import App from './App.jsx'
import Root from "./routes/root";
import About from './routes/About.jsx';
import NORoutes from './routes/Noroutes/NORoutes.jsx';
import Ccardkom from './routes/Ccardkom.jsx';
import Likes from './routes/Likes.jsx';
import KOrzika from './routes/KOrzika.jsx';
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <NORoutes />,
    children:[
      {
        path: "/",
        element: <Root />
      },
      {
        path: "/about",
        element:<About />
      },
      {
        path: "/cardkom/:id",
        element: <Ccardkom />
      },
      {
        path: "/sevimlilar",
        element: <Likes/>
      },
      {
        path: "/Korzinka",
        element:<KOrzika/>
      }

    ]
  },
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
