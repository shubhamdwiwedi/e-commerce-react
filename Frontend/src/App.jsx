import React from 'react'
import Navbar from './components/Navbar'
import Front from './components/Front'
import Section2 from './components/Section2'
import Section3 from './components/Section3'
import {useState} from 'react'
const App = () => {
  const productdetails =[
    {
      img: "https://plus.unsplash.com/premium_photo-1764481902408-d61629d92445?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      productname: "Merino Wool Pullover",
      price: "$280",
      rating: "4.8 (126)"

    },
    {
      img: "https://images.unsplash.com/photo-1714143136367-7bb68f3f0669?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      productname: "Classic denim jeans",
      price: "$280",
      rating: "4.8 (126)"

    },
    {
      img: "https://plus.unsplash.com/premium_photo-1675186049563-000f7ac02c44?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      productname: "The signature overcoat",
      price: "$230",
      rating: "4.3 (926)"

    },
    {
      img: "https://images.unsplash.com/photo-1621773881532-fe65715b5137?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      productname: "Sleek white shirt",
      price: "$80",
      rating: "4.0 (156)"

    },
    {
      img: "https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4?q=80&w=741&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      productname: "woolen set",
      price: "$470",
      rating: "4.8 (147)"

    },
    {
      img: "https://images.unsplash.com/photo-1771074153183-5849e68c5da6?q=80&w=808&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      productname: "kids Wool Pullover",
      price: "$90",
      rating: "4.5 (528)"

    }
  ]
  const [num, setnum]= useState(0)
  const increasenum=()=>{
    setnum(prev => prev + 1)
  }
  const decreasenum=()=>{
    setnum(prev => prev - 1)
  }
  return (
    <div className='h-screen w-screen overflow-x-hidden no-scrollbar '>
      <Navbar cart={num}/>
      <Front />
      <Section2 />
      <Section3 productdetails={productdetails} increaseitem={increasenum} decreaseitem={decreasenum}/>
      
    </div>
  )
}

export default App




