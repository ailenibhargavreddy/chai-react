import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom"
import './index.css'
import App from './App.jsx'
import Home from './Home.jsx'
import About from './About.jsx'
import Contact from './Contact.jsx'
import User from './User.jsx'
import Github from './Github.jsx'

const router  = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App/>}>
       <Route path='/about' element={<About/>}></Route>
        <Route path='/contact' element={<Contact/>}></Route>
        <Route path='/user/:userid' element={<User/>}></Route>
         <Route path='github' element={<Github/>}></Route>
    </Route>
   

  )
)

createRoot(document.getElementById('root')).render(
<StrictMode>
  <RouterProvider router={router}/>
</StrictMode>
)
