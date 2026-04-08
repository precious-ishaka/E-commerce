import React from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/admin_assets/assets'
import { FaJediOrder } from "react-icons/fa6";
import { FaListUl } from "react-icons/fa6";
import { MdAddCircleOutline } from "react-icons/md";




const SideBar = () => {
  return (
    <div className='w-[18%] m-h-screen border-r-2'>
        <div className='flex flex-col gap-4 pt-6 pl-[20%] text-[15px]'> 
            <NavLink to='/add' className=' flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-1'>
           <MdAddCircleOutline  className='size-9'/>
             <p className='hidden md:block'> Add Items</p>
            </NavLink>

                <NavLink to='/lists' className=' flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-1'>
      <FaListUl  className='size-9'/>
             <p className='hidden md:block'> List Items</p>
            </NavLink>

                <NavLink to='/orders' className=' flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-1'>
          <FaJediOrder className='size-9'/>
             <p className='hidden md:block'> Orders</p>
            </NavLink>
        </div>
    </div>
  )
}

export default SideBar    