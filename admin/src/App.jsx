import { useState, useEffect } from 'react'
import NavBar from './components/NavBar'
import SideBar from './components/SideBar'
import { Routes, Route } from 'react-router-dom'
import Add from '../src/pages/Add'
import Lists from '../src/pages/Lists'
import Orders from '../src/pages/Orders'
import Login from './pages/Login';
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'


export const backendURL = import.meta.env.VITE_BACKEND_URL;
function App() {
 
  const [token, setToken] = useState(localStorage.getItem('token')?localStorage.getItem('token'): '')

  useEffect(()=>{
localStorage.setItem('token', token)
  },[token])

  return (
   <div className='bg-gray-50 min-h-screen'>
    <ToastContainer/>
{token === ""?  <Login setToken={setToken}/> :
<>
    <NavBar setToken={setToken}/>
    <hr />

    <div className='flex w-full'>
<SideBar/>
<div className='w-2/3 mx-auto ml-[max(5vw,25px)] my-8 text-gray-600 text-base'>
<Routes>
  <Route path='/add' element={<Add token={token}/>}/>
   <Route path='/lists' element={<Lists token={token}/>}/>
    <Route path='/orders' element={<Orders token={token}/>}/>
</Routes>
</div>
    </div>
</>

}

   </div>

  )
}

export default App
