import React, { useEffect } from 'react'
import { MdFastfood } from "react-icons/md";
import { IoIosSearch } from "react-icons/io";
import { FaBagShopping } from "react-icons/fa6";
import { useContext } from 'react';
import { dataContext } from '../context/UserContext';
import { food_items } from '../food';
import { useSelector } from 'react-redux';

function Nav() {
  let{input,setInput, cate, setCate ,showCart, setShowCart}=useContext(dataContext)
  useEffect(()=>{
    let newlist=food_items.filter((items)=>items.food_name.includes(input)||items.food_name.toLowerCase().includes(input))
    setCate(newlist)
  },[input])
    // let items=useSelector(state=>state.card)
    let items = useSelector(state => state.cart)

  return (
    <div className='w-full h-18 flex justify-between items-center px-8 fixed'>
        <div className='w-[60px] h-[50px] bg-white flex justify-center items-center rounded-md shadow-xl'>
            <MdFastfood className='w-[30px] h-[30px] text-green-500' />


        </div>
        <form className='w-[70%] h-[50px] bg-white flex items-center px-5 gap-5 rounded-md shadow-md md:w-[70%]'onSubmit={(e)=>e.preventDefault()}>

            <IoIosSearch className='text-green-500 w-5 h-5 rounded-md' />
            <input type='text' placeholder='Search Items...' className='w-full outline-none text-[20px]'
            onChange={(e)=>setInput(e.target.value)} value={input}></input>


        </form>

         <div className='w-[60px] h-[50px] bg-white flex justify-center items-center
          rounded-md shadow-xl relative'
         onClick={()=> {
          setShowCart(true)
         }}>
            <span className='absolute top-0 right-1.5 text-green-500 font-bold'>{items.length}</span>
            <FaBagShopping className='w-[30px] h-[30px] text-green-500' />

         </div>  

         


    </div>
  )
}

export default Nav