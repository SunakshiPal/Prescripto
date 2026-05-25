import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets'

const Appointment = () => {
  const { docId } = useParams()
  const { doctors, currencySymbol } = useContext(AppContext)

  // Fix 1: Corrected typo 'daysOfWeek' (was 'dayOfWeek') and 'TUES'->'TUE', 'THURS'->'THU'
  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

  const [docInfo, setDocInfo] = useState(null)
  const [docSlots, setDocSlots] = useState([])
  const [slotIndex, setSlotIndex] = useState(0)
  const [slotTime, setSlotTime] = useState('')

  const fetchDocInfo = async () => {
    const doc = doctors.find(doc => doc._id === docId)
    setDocInfo(doc)
    console.log(doc)
  }

  const getAvailableSlots = async () => {
    setDocSlots([])

    let today = new Date()

    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(today)
      currentDate.setDate(today.getDate() + i)

      let endTime = new Date()
      endTime.setDate(today.getDate() + i)
      endTime.setHours(21, 0, 0, 0)

      if (today.getDate() === currentDate.getDate()) {
        currentDate.setHours(currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10)
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0)
      } else {
        currentDate.setHours(10)
        currentDate.setMinutes(0)
      }

      let timeSlots = []
      while (currentDate < endTime) {
        let formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        timeSlots.push({
          datetime: new Date(currentDate),
          time: formattedTime
        })
        currentDate.setMinutes(currentDate.getMinutes() + 30)
      }
      setDocSlots(prev => ([...prev, timeSlots]))
    }
  }

  useEffect(() => {
    fetchDocInfo()
  }, [doctors, docId])

  useEffect(() => {
    getAvailableSlots()
  }, [docInfo])

  useEffect(() => {
    console.log(docSlots)
  }, [docSlots])

  // Fix 2: Added booking handler
  const handleBookAppointment = () => {
    if (!slotTime) {
      alert('Please select a time slot before booking.')
      return
    }
    const selectedSlot = docSlots[slotIndex]?.find(item => item.time === slotTime)
    console.log('Booking appointment:', { docId, slot: selectedSlot })
    // TODO: integrate with booking API
    alert(`Appointment booked with ${docInfo.name} on ${selectedSlot?.datetime.toDateString()} at ${slotTime}`)
  }

  return docInfo && (
    <div>
      {/* ------ Doctor details ----- */}
      <div className='flex flex-col sm:flex-row gap-4'>
        <div>
          <img className='bg-primary w-full sm:max-w-72 rounded-lg' src={docInfo.image} alt="" />
        </div>

        <div className='flex-1 border border-gray-400 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[-80px] sm:mt-0'>
          {/* ------- Doctor info ------ */}
          <div className='flex items-center gap-2'>
            <p className='text-2xl font-semibold text-gray-900'>{docInfo.name}</p>
            <img src={assets.verified_icon} alt="" />
          </div>

          <div className='flex items-center gap-2 text-sm mt-1 text-gray-600'>
            <p>{docInfo.degree} - {docInfo.speciality}</p>
            <button className='py-0.5 px-2 border text-xs rounded-full'>{docInfo.experience}</button>
          </div>

          {/* ---- Doctor about ---- */}
          <div className='mt-3'>
            <div className='flex items-center gap-1 text-sm font-medium text-gray-900'>
              <p>About</p>
              <img src={assets.info_icon} alt="" />
            </div>
            <p className='text-sm text-gray-500 max-w-[700px] mt-1'>{docInfo.about}</p>
          </div>

          <p className='text-gray-500 font-medium mt-4'>
            Appointment fee: <span className='text-gray-900'>{currencySymbol}{docInfo.fees}</span>
          </p>
        </div>
      </div>

      {/* --- Booking slots --- */}
      <div className='sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700'>
        <p>Booking Slots</p>

        {/* Fix 3: 'onclick' -> 'onClick', fixed template literal string (was broken plain string), fixed 'Item'->'item', 'daysOfWeek' ref, '.getDate' -> '.getDate()' */}
        <div className='flex items-center gap-3 w-full overflow-x-scroll mt-4'>
          {docSlots.length > 0 && docSlots.map((item, index) => (
            <div
              onClick={() => setSlotIndex(index)}
              className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${slotIndex === index ? 'bg-primary text-white' : 'border border-gray-200'}`}
              key={index}
            >
              <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
              {/* Fix 4: '.getDate' -> '.getDate()' */}
              <p>{item[0] && item[0].datetime.getDate()}</p>
            </div>
          ))}
        </div>

        {/* Fix 5: Fixed closing parenthesis placement in .map(), 'item.item' -> 'item.time', '.tolowerCase()' -> '.toLowerCase()', fixed template literal */}
        <div className='flex items-center gap-3 w-full overflow-x-scroll mt-4'>
          {docSlots.length > 0 && docSlots[slotIndex].map((item, index) => (
            <p
              onClick={() => setSlotTime(item.time)}
              className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${item.time === slotTime ? 'bg-primary text-white' : 'text-gray-400 border border-gray-300'}`}
              key={index}
            >
              {item.time.toLowerCase()}
            </p>
          ))}
        </div>

        {/* Fix 6: Added Book Appointment button */}
        <button
          onClick={handleBookAppointment}
          className='bg-primary text-white px-14 py-3 rounded-full mt-8 font-light text-sm hover:bg-primary/90 transition-all duration-300'
        >
          Book an Appointment
        </button>
      </div>
      {/* Listing related doctors  */}
      <Relateddoctors docId={docId} speciality={docInfo.speciality} />
    </div>
  )
}

export default Appointment