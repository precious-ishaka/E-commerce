import React from 'react'
import { assets } from '../assets/frontend_assets/assets'


const Footer = () => {
  return (
    <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm '>
<div>
    <img src={assets.logo} className='w-32 mb-5' />
    <p className='w-full md:w-2/3 text-gray-600'>
        The journey toward a meaningful life is built upon the courage to embrace your truth, the kindness you offer to others, and the quiet resilience to keep moving forward despite every challenge.</p>
</div>

<div>
    <p className='text-xl font-medium mb-5'>COMPANY</p>
    <ul className='flex flex-col gap-1 text-gray-600'>
<li>HOME</li>
<li>ABOUT US</li>
<li>DELIVERY</li>
<li>PRIVACY POLICY</li>
    </ul>
</div>

<div>
    <p className='text-xl mb-5 font-medium'>GET IN TOUCH</p>
      <ul className='flex flex-col gap-1 text-gray-600'>
<li>+2349139272659</li>
<li>ishakaprcious75@gmail.com</li>
    </ul>
</div>

<div>
    <hr />
    <p className='py-5 text-sm text-center'>Copyright &copy; {new Date().getFullYear()} - All Rights Reserved</p>
</div>
    </div>
  )
}

export default Footer