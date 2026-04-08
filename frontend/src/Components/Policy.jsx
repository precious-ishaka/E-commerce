import React from 'react'
import { RiExchangeFundsLine } from "react-icons/ri";
import { TfiSupport } from "react-icons/tfi";
import { TbBrandDaysCounter } from "react-icons/tb";



const Policy = () => {
  return (
    <div className='text-center flex flex-col sm:flex-row justify-around qap-12 sm:gap-2 texr-center py-6'>
<div className='m-5'>
<RiExchangeFundsLine className='size-20 mb-5 m-auto' />
<p className='font-semibold'>Easy Exchange Policy</p>
<p className='text-gray-400'>We Offer Hassle Free Exchange Policy.</p>
</div>

<div className='m-5'>
<TbBrandDaysCounter className='size-20 mb-5 m-auto' />
<p className='font-semibold'>Days Return Policy</p>
<p className='text-gray-400'>We Provide 3 Days Free Return Policy.</p>
</div>

<div className='m-5'>
<TfiSupport className='size-20 mb-5 m-auto' />
<p className='font-semibold'>Best Customer Policy</p>
<p className='text-gray-400'>We Provide 24/7 Customer Support.</p>
</div>
    </div>
  )
}

export default Policy