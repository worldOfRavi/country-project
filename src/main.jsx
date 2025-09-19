import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createBrowserRouter, RouterProvider} from 'react-router-dom';
import App from './App.jsx';
import Home from '../components/Home.jsx';
import Contact from '../components/Contact.jsx';
import ErrorPage from '../components/ErrorPage.jsx';
import CountryDetail from '../components/CountryDetails.jsx';

const router = createBrowserRouter([
  {
    path:"/",
    element:<App />,
    errorElement : <ErrorPage />,
    children : [
      {
        index:true,
        element : <Home />
      },
      {
        path:"/contact",
        element : <Contact />
      },
      {
        path:"/:country",
        element : <CountryDetail  />
      },
      {
        path : "*",
        element : <ErrorPage />
      }
    ]
  }
])



createRoot(document.getElementById('root')).render(
  <RouterProvider router={router}></RouterProvider>
)
