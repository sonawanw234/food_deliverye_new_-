import React from 'react'
import image1 from "../assets/image1.avif"
import { AddItem } from '../redux/cartSlice'
import { useDispatch } from 'react-redux'

function Card( {name,image, id, price,type}) {
  let dispatch=useDispatch()
  return (
    <div className='w-[270px] h-[370px] bg-white p-3 rounded-lg flex-col gap-3 shadow-lg hover:border-2 border-green-400'> 
        <div className='h-[60%] w-full overflow-hidden rounded-lg'>
                    <img src={image} alt="" className='object-cover w-full h-full'/>
        </div>
        <div className='text-2xl font-semibold'>
            {name}
        </div>
        <div className='w-full flex justify-between items-center'>
            
            <div className='text-xl font-bold text-green-500'> Rs:{price}</div>
            <div className='text-xl font-semibold text-green-500'>{type}</div>
        </div>
        <button className='w-full p-3 mt-3 bg-green-600 rounded-lg text-white  hover:bg-green-400 transition-all'
        onClick={()=>dispatch(AddItem({id, name,price, image, qty:1}))}>Add To Dish</button>


    </div>
  )
}

export default Card