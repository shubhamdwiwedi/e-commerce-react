import React from 'react'
import { useState } from 'react'
const Navbar = (props) => {
  const [menu, setmenu] = useState("home")
  
  return (
    <div className="h-20 w-full flex items-center justify-between px-10 border-b-2 border-gray-300">
      <h2 className="text-3xl font-medium">AESTHETE</h2>

      <ul className="flex gap-8 text-lg">
        <li onClick={()=>{setmenu("home")}} >Home {menu==="home"  ? <hr  className="border-none h-[2px] w-full bg-black rounded-full mt-1"/>:<></> }</li>
        <li onClick={()=>{setmenu("mens")}} >Mens {menu==="mens"  ? <hr  className="border-none h-[2px] w-full bg-black rounded-full mt-1"/>:<></> } </li>
        <li onClick={()=>{setmenu("womens")}} >Womens {menu==="womens"  ? <hr className="border-none h-[2px] w-full bg-black rounded-full mt-1"/>:<></> } </li>
        <li onClick={()=>{setmenu("kids")}} >Kids {menu==="kids"  ? <hr className="border-none h-[2px] w-full bg-black rounded-full mt-1"/>:<></> } </li>
      </ul>

      <div className="flex gap-6">
        <i className="ri-user-3-line text-3xl"></i>
        <div className='relative'>
        <div className="absolute top-[-10px] right-[-12px] h-6 w-6 bg-black text-white rounded-full flex items-center justify-center">{props.cart}</div>
        <i className="ri-shopping-cart-2-line text-3xl"></i>
        </div>
      </div>
    </div>
  )
}

export default Navbar