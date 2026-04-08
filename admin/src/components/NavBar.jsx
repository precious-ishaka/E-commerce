import React from 'react'
import { assets } from '../assets/admin_assets/assets'


const NavBar = ({setToken}) => {
  return (
    <div className='flex items-center justify-between py-2 px-[4%]'>
        <img className='max-w-39 ' src={assets.logo} alt="" /> 
        <button onClick={()=>setToken('')} className='bg-gray-800 text-white py-2 px-5 sm:px-7  rounded-full cursor-pointer'>Logout</button>
    </div>
  )
}

export default NavBar