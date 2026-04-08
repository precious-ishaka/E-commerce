import React from 'react'
import Title from '../Components/Title'
import { assets } from '../assets/frontend_assets/assets'

const Contact = () => {
  return (
    <div>
<div className='text-2xl text-center pt-8 border-t'>
      <Title text1={'CONTACT'} text2={'US'}/>
    </div>

<div className='my-10 flex flex-col justify-center md:flex-row gap-10'>
  <img src={assets.contact_img} className='w-full md:w-1/2 object-cover rounded' alt='contact' />
  <div className='flex flex-col justify-center items-start gap-6 md:w-1/2'>
<p className='font-semibold text-xl text-gray-600'>OUR STORE </p>
<p className='text-xl text-gray-500'>296 Ojo Road <br />Lagos, Nigeria </p>
<p className='text-xl text-gray-500'>Tel: +2349139272659 <br />Email: ishakaprecious734@gmail.com </p>
 <p className='font-semibold text-xl text-gray-600'>Learn more about us </p>
 <button className= 'border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>Explore More</button>
  </div>
</div>

    </div>
  )
}

export default Contact