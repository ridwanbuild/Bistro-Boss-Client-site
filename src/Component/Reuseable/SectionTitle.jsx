import React from 'react'

export default function SectionTitle({subHeading, heading} ) {
  return (
    <div>
      <section className='  flex items-center pb-10 justify-center flex-col'>

        <p className='italic text-yellow-700'>{subHeading}</p>
        <h1 className='text-xl border-gray-300 w-68 text-center  font-semibold border-0 border-y-1'>{heading}</h1>

      </section>

      
    </div>
  )
}
