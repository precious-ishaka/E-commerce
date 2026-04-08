import React from 'react'
import Title from '../Components/Title'
import { assets } from '../assets/frontend_assets/assets'

const About = () => {
  return (
   <div>
     <div className='text-2xl text-center pt-8 border-t'>
      <Title text1={'ABOUT'} text2={'US'}/>
    </div>

    <div className='my-10 flex flex-col md:flex-row gap-16'>
<img src={assets.about_img} className='w-full md:max-w-112.5'/>
<div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
<p>It all started with a simple problem.  We looked everywhere for Clothes, but everything we found was either too expensive, poorly made, or didn't align with our values.

So, we decided to create our own.

At Forever, we believe that Your luxury should be accessible. We’ve spent months researching materials and partnering with ethical manufacturers to bring you products that we use in our own homes every single day.

Our mission is simple: to provide Target Audience with Main Benefit. We’re glad you’re here.</p>
<p>Since our inception, we hav e worked tirelessly to create a diverse selection </p>
<b className='text-gray-800'>OUR MISSION</b>
<p>Our Mission Here is to empower customers with choice, convenience, </p>
</div>
    </div>
    <div className='text-4xl py-4'>
<Title text1={"WHY"} text2={"CHOOSE US"}/>
    </div>
    <div className='flex flex-col md:flex-row text-sm mb-20'>
<div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
<b>Quality Assurance</b>
<p className='text-gray-600'>We meticulously</p>
</div>
<div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
<b>Convenience</b>
<p className='text-gray-600'>With our user-friendly</p>
</div>
<div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
<b>Exceptional customer</b>
<p className='text-gray-600'>We meticulously</p>
</div>
    </div>
   </div>
  )
}

export default About