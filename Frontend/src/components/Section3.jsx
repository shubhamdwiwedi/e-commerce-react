import React from 'react'
import Productlist from './Productlist'
const Section3 = (props) => {
  return (
    
    <div className='h-screen w-screen mt-18 bg-[#F5F5F5] '>
      {/* text and text container */}
         <h1 className='text-4xl font-bold capitalize ml-6'>featured edit</h1>
         {/* second text div */}
         <div className='flex justify-between pr-10'>
            <h3 className='text-base ml-6  text-[#5E5E5E] tracking-wider'>Our most-loved pieces from the current collection.</h3>
            {/* view products button */}
            <div className='flex flex-col items-center w-37 '>

            <h3 className='text-base font-semibold uppercase'>view products</h3>
            <div className='h-[2px] w-[130px] bg-black'></div>
            </div>
         </div>

         <Productlist productdetails={props.productdetails} increaseitem={props.increaseitem} decreaseitem={props.decreaseitem} />
    </div>
  )
}

export default Section3