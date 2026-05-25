import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <div>
       
      {/* Heading */}
      <div className='text-center text-2xl pt-10 text-gray-500'>
        <p>CONTACT <span className='text-gray-700 font-semibold'>US</span></p>
      </div>

      {/* Content */}
      <div className='my-10 flex flex-col md:flex-row items-center justify-center gap-10 mb-28 text-sm'>

        {/* Image */}
        <img 
          className='w-full max-w-[300px] md:max-w-[350px] object-contain' 
          src={assets.contact_image} 
          alt='contact' 
        />

        {/* Text */}
        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-lg text-gray-600'>OUR OFFICE</p>

          <p className='text-gray-500'>
            54827 Willms Station <br/>
            Suite 320, Washington, USA
          </p>

          <p className='text-gray-500'>
            Tel: (415) 555-0132 <br/>
            Email: doctorsvisit@gmail.com
          </p>

          <p className='font-semibold text-lg text-gray-600'>
            CAREERS AT PRESCRIPTO
          </p>

          <p className='text-gray-500'>
            Learn more about our team and job openings.
          </p>

          <button className='border border-black px-8 py-3 text-sm hover:bg-black hover:text-white transition-all duration-500'>
            Explore Jobs
          </button>
        </div>

      </div>
    </div>
  )
}

export default Contact