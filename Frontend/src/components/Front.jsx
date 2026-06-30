import React from 'react'
import Right from './Right'
import Left from './Left'

const Front = () => {
  return (
    <div className='h-[80vh] w-full flex mt-10 gap-65 '>
        <Left />
        <Right />
    </div>
  )
}

export default Front