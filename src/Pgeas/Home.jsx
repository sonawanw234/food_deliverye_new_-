import React, { useContext, useState } from 'react'
import Nav from '../components/Nav'
import categories from '../Category'
import Card from '../components/Card'
import { food_items } from '../food'
import { dataContext } from '../context/UserContext'
import { RxCross2 } from "react-icons/rx";
import Card1 from '../components/Card1'
import { useSelector } from 'react-redux'
import Hero from '../components/Hero'
import Footer from '../components/Footer'
import { motion } from "motion/react"

function Home() {
  let { Cate, setCate, input, showCart, setShowCart } = useContext(dataContext)
  function filter(categories) {
    if (categories === "All") {
      setCate(food_items)
    } else {
      let newlist = food_items.filter((items) => (items.food_category === categories))
      setCate(newlist)
    }
  }

  // let items = useSelector(state => state.cart)
  let items = useSelector(state => state.cart);


  let subtotal = items.reduce((total, items) => total + items.qty * items.price, 0)
  console.log(subtotal)
  let deliveryfee = 20;
  let taxes = subtotal * 0.5 / 100;
  let total = Math.floor(subtotal + deliveryfee + taxes);

  return (
    <div className=' bg-slate-200 w-full min-h-screen '>
      <Nav />
      {!input ?
        <div className='flex flex-wrap justify-center items-center gap-5 w-full pt-20'>
          {categories.map((items) => (<div className='w-[140px] h-[150px] bg-white flex flex-col items-center gap-5 p-5 justify-start trxt-[20px]
         font-semibold text-gray-600 shadow-md rounded-lg hover:bg-green-200 cursor-pointer
          transition-all duration-400' onClick={() => filter(items.name)}>
            {items.image} {items.name}</div>))}
        </div> : null}

        <div className='m-6 hover:border-green-400  '>
          <Hero/>
        </div>

      <div>
        <motion.div

         initial={{opacity:0,y:20}}
                whileInView={{opacity:1, y:0}}
                transition={{duration:0.5, delay:0.7}}
                viewport={{once:true}}
        
        className='w-full flex flex-wrap gap-5 px-5 justify-center items-center pt-8'>
          {Cate.map((items) => (
            <Card name={items.food_name} image={items.food_image} price={items.price} id={items.id} type={items.food_type} />
          ))}
        </motion.div>

      </div>






      <div className={` w-full md:w-[40vw] h-full fixed top-0 right-0 bg-white shadow-xl p-6 transition-all duration-500 overflow-auto  ${showCart ? "translate-x-0" : "translate-x-full"}`}>

        <header className='w-full flex justify-between items-center'>
          <span className='text-green-400 text-[18px ] font-semibold'>Order items</span>
          <RxCross2 className='w-[30px] h-[30px] text-green-400 text-[18px ] font-semibold cursor-pointer hover:text-gray-600'
            onClick={() => setShowCart(false)} />
        </header>












        {items.length > 0 ? <>
          <div className='w-full mt-8 flex flex-col gap-5'>
            {items.map((item) => (
              <Card1 name={item.name} price={item.price} image={item.image} id={item.id} qty={item.qty} />
            ))}
          </div>
          <div className='w-full border-t-2 border-b-2 border-gray-500 mt-5 flex flex-col gap-4 p-8'>
            <div className='w-full flex justify-between items-center'>
              <span className='text-lg text-gray-600 font-semibold'>Subtotal</span>
              <span className='text-green-400 font-semibold text-lg'>Rs{subtotal}/-</span>
            </div>
            <div className='w-full flex justify-between items-center'>
              <span className='text-lg text-gray-600 font-semibold'>Deliveryfee</span>
              <span className='text-green-400 font-semibold text-lg'>Rs{deliveryfee}/-</span>
            </div>
            <div className='w-full flex justify-between items-center'>
              <span className='text-lg text-gray-600 font-semibold'>Taxes</span>
              <span className='text-green-400 font-semibold text-lg'>Rs{taxes}/-</span>
            </div>

          </div>

          <div className='w-full flex justify-between items-center p-8'>
            <span className='text-2xl text-gray-600 font-semibold'>Total</span>
            <span className='text-green-400 font-semibold text-lg'>Rs{total}/-</span>
          </div>

          <button className='w-full p-3 mt-3 bg-green-600 rounded-lg text-white  hover:bg-green-400 
        transition-all'> Place Order</button>
        </> : <div className='text-center font-bold text-2xl text-green-500'>empty cart</div>}


      </div>
      <Footer/>


    </div>
  )
}

export default Home