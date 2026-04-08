import { ShopContext } from '../../context/ShopContext.jsx';
import React, { useState, useRef, useEffect, useContext } from 'react'
import {assets} from '../assets/frontend_assets/assets.js'
import {NavLink, Link} from 'react-router-dom'
import { BiSearchAlt } from "react-icons/bi";
import { CgProfile } from "react-icons/cg";
import { BsCart3 } from "react-icons/bs";
import { GrMenu } from "react-icons/gr";
import { MdOutlineArrowBackIos } from "react-icons/md";

const NavBar = () => {
  const [visible, setVisible] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const profileRef = useRef(null)
   const {search, setSearch, showSearch,
     setShowSearch,getCartCount, navigate, token, setToken,setCartItems, logout}  = useContext(ShopContext)




  useEffect(() => {
    function handleClickOutside(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false)
      }
    }
    function handleEsc(e) {
      if (e.key === 'Escape') setProfileOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEsc)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEsc)
    }
  }, [])

  return (
    <div className='flex items-center justify-between py-5 font-medium'>
       
<Link to='/'><img src={assets.logo} alt="Logo" className='w-32' /></Link>
<ul className='hidden sm:flex gap-5 text-sm text-gray-700'>
  <NavLink to="/"className='flex flex-col items-center gap-1'>
    <p>HOME</p>
    <hr  className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden'/>
    </NavLink>

      <NavLink to="/collection" className='flex flex-col items-center gap-1'>
    <p>COLLECTIONS</p>
    <hr  className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden'/>
    </NavLink>

    <NavLink to="/about" className='flex flex-col items-center gap-1'>
      <p>ABOUT</p>
      <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden'/>
    </NavLink>

<NavLink to="/contact" className='flex flex-col items-center gap-1'>
  <p>CONTACT</p>
  <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden'/>
</NavLink>
</ul>
  <div className='flex items-center gap-5'>
  
      <BiSearchAlt className='w-5 cursor-pointer mt-1' onClick={()=>setShowSearch(prev=>!prev)}/>
    <div className='relative' ref={profileRef}>
      <button
        aria-haspopup="true"
        aria-expanded={profileOpen}
        onClick={() => setProfileOpen(prev => !prev)}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setProfileOpen(prev => !prev) }}
        className='cursor-pointer w-8 h-8 flex items-center justify-center'>
         
        <CgProfile className='w-5 h-5'/>
      </button>
      {profileOpen && (
        <div className='absolute right-0 mt-2 z-50'>
          <div className='flex flex-col gap-2 w-40 py-3 px-4 bg-white text-gray-700 rounded shadow-md border'>
            <NavLink to="/profile" onClick={() => setProfileOpen(false)} className='px-2 py-1 rounded hover:bg-gray-100'>My Profile</NavLink>
            <NavLink to="/orders" onClick={() => setProfileOpen(false)} className='px-2 py-1 rounded hover:bg-gray-100'>Orders</NavLink>
            {token ?
              <button onClick={() => { setProfileOpen(false); logout() }} className='text-left px-2 py-1 rounded hover:bg-gray-100'>Logout</button>
              :
              <NavLink to="/login" onClick={() => setProfileOpen(false)} className='px-2 py-1 rounded hover:bg-gray-100'>Log In</NavLink>
           }
          </div>
        </div>
      )}
    </div>
    
  <Link to='/cart' className='cursor-pointer relative'> 
  <BsCart3/>
  <p className='absolute right-2 -bottom-1.25 w-4 text-center leading-4 bg-black text-white rounded-full aspect-square text-[10px]'>{getCartCount()}</p> 
</Link>
  <GrMenu onClick={() => setVisible(!visible)} className=' sm:hidden'/>
</div>
<div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all z-50 ${visible ? 'w-full' : 'w-0'}` }>
<div className='flex flex-col text-gray-600'>
<div  onClick={()=>setVisible(!visible)} className='flex flex-col items-center gap-4 p-3 cursor-pointer'>
<MdOutlineArrowBackIos className='h-4 rotate-360'/>
<p>Back</p>
<NavLink className='py-5 pl-6  ' to="/">HOME</NavLink>
<NavLink className='py-5 pl-6  ' to="/collection">COLLECTIONS</NavLink>
<NavLink className='py-5 pl-6  ' to="/about">ABOUT</NavLink>
<NavLink className='py-5 pl-6 ' to="/contact">CONTACT</NavLink>

</div>
</div>
</div>

    </div>



  )
}

export default NavBar