import React from 'react'

const Card = (props) => {
  return (

    <div className='h-full w-[280px] py-10 p-4 ml-4 shrink-0 rounded-lg '>
       {/* Product Image */}
        <div className='h-90 w-60 rounded-xl '>
                <img className='h-full w-full object-cover rounded-xl' src={props.img} alt="" />
        </div>
            {/* product name and price */}
        <div className='flex justify-between pr-1'>
        <h3 className=''>{props.productname}</h3>
        <h3 className='font-thin'>{props.price}</h3>
        </div>
        {/* ratings and button */}
        <div>
        {/* Rating */}
        <div className='flex gap-1 items-center'>
        <i className="ri-star-fill" ></i>
        <h4 className='text-sm font-thin'>{props.rating}</h4>
        </div>

        {/* add to cart button */}
        <button className='h-8 w-full bg-black text-white rounded-md mt-2' onClick={props.increaseitem}><i className="ri-add-line">add to cart</i></button>

        </div>
    </div>
  )
}

export default Card