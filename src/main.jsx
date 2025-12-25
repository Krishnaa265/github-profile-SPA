import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider, useLoaderData } from 'react-router-dom'
import Layout from './Layout.jsx'
import Home from './components/home/Home.jsx'
import Aboutus from './components/aboutus/Aboutus.jsx'
import Contactus from './components/contactus.jsx/Contactus.jsx'
import User from './components/user/User.jsx'
import Github, { githubLoader } from './components/github/github.jsx'


const router = createBrowserRouter([{
  path : '/',
  element : <Layout/>,
  children : [
    {path : "",
      element : <Home/>
    },
    {path : "About",
      element : <Aboutus/>},
      {path : "Contact",
      element : <Contactus/>},
      {
        path :"User/:userid",
        element:<User/>
      },
      {
        loader : githubLoader,
        path :"github",
        element:<Github/>
      }
  ]
}])

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <RouterProvider router = {router}/>
  </StrictMode>,
)
