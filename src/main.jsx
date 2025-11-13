import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Shared/LayOut/Root.jsx';
import Home from './Pages/Home.jsx';
import Products from './Pages/Products.jsx';
import AboutUs from './Pages/AboutUs.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    children:[
      {
        path:'/products',
        Component:Products
      },
      {
        path:'/home',
        Component:Home
      },
      {
        path:'/about-us',
        Component:AboutUs
      }

    ]
  },
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
