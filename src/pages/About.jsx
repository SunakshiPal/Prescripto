import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>

      {/* Heading */}
      <div className='text-center text-2xl pt-10 text-gray-500'>
        <p>About <span className='text-gray-700 font-semibold'>Us</span></p>
      </div>

      {/* Image + Content */}
      <div className='my-10 flex flex-col md:flex-row gap-12 items-center'>

        <img 
          className='w-full md:max-w-[360px]' 
          src={assets.about_image} 
          alt='About us' 
        />

        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>

          <p>
            Our Medical Appointment App is designed to simplify and modernize the way patients connect with healthcare professionals. We provide a seamless digital platform where users can easily browse through a wide range of qualified doctors, explore their specialties, and book appointments with just a few clicks.
          </p>

          <p>
            We focus on delivering a reliable and secure experience by integrating advanced technologies and intuitive design. Our platform ensures that users can access accurate doctor information, check availability in real time, and manage their appointments effortlessly.
          </p>

          <b className='text-gray-800'>Our Vision</b>

          <p>
            Our vision is to revolutionize the healthcare experience by creating a fully digital, accessible, and patient-centric appointment system. We aim to connect users with the right healthcare professionals anytime, anywhere.
          </p>

        </div>
      </div>

      {/* Why Choose Us */}
      <div className='text-xl my-4 text-center'>
        <p>
          WHY <span className='text-gray-700 font-semibold'>CHOOSE US</span>
        </p>
      </div>

      <div className='flex flex-col md:flex-row mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-point'>
          <b> EFFICIENCY:</b>
          <p>Our platform ensures fast and streamlined appointment booking, saving time and reducing waiting hassles.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-point'>
          <b>CONVENIENCE:</b>
          <p>Easily book, manage, and access appointments anytime, anywhere with a user-friendly interface.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-point'>
          <b>PERSONALISATION:</b>
          <p>Get tailored doctor recommendations based on your preferences and healthcare needs.</p>
        </div>
      </div>

    </div>

    
  )
}

export default About