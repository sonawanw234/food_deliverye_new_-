import React from 'react'
import images from"../assets/images.jpeg"
import images_bg from "../assets/images_bg.jpeg"
import { motion } from "motion/react"

function Hero() {
    return (
         <section className=" gap-8 items-center py-12 m-6  rounded-lg">
            <div className=' flex flex-col items-center'>
                <motion.h1
                initial={{opacity:0,y:20}}
                whileInView={{opacity:1, y:0}}
                transition={{duration:0.5, delay:0.7}}
                viewport={{once:true}}
                
                className="text-4xl md:text-5xl font-extrabold leading-tight mb-4 items-center">
                    Most Fastest Food
                    Delivery Service
                </motion.h1>
                <motion.p 
                initial={{opacity:0,y:50}}
                whileInView={{opacity:1, y:0}}
                transition={{duration:0.5, delay:1}}
                viewport={{once:true}}
                className=" mb-6 text-green-900 font-semibold">
                    Enter your location to get your nearest restaurants or get deliver foods & enjoy. Happy foodie life


                </motion.p>
                <div
                 className="flex gap-4">
                    <motion.a 
                    initial={{opacity:0,y:20}}
                whileInView={{opacity:1, y:0}}
                transition={{duration:0.5, delay:0.7}}
                viewport={{once:true}}
                
                    
                    href="./" className="bg-green-600 text-white px-5 py-3 rounded-lg 
                     shadow">Find Foods</motion.a>
                    
                </div>
            </div>
            <div className="  flex justify-center  mt-6 rounded-lg">
                <motion.img
                initial={{opacity:0,y:60}}
                whileInView={{opacity:1, y:0}}
                transition={{duration:0.5, delay:0.9}}
                viewport={{once:true}}
                
                 src={images} alt="Agency Illustration" className="w-full h-[60%]  rounded-lg" />
            </div>
        </section>
    )
}

export default Hero