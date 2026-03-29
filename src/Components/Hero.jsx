import React from 'react'
import { assets } from '../assets/assets'

function Hero() {
    return (
        <div className='flex flex-col sm:flex-row w-screen h-[60vh] shadow bg-gray-100  '>
            <div className='w-full sm:w-[50%]  flex items-center justify-center  sm:relative sm:left-20 '>
                <div className='w-full h-[80%] flex flex-col items-center justify-center sm:mt-1 mt-20 '>
                    <p  className='sm:text-[80px] text-[50px] font-bold tracking-tight leading-9 sm:py-5 mt-5' >Care Your Pet</p>
                    <p  className='sm:text-[80px] text-[50px] font-bold tracking-tight leading-9 py-5 '>Like Family</p>
                    <p className='sm:px-2 sm:mt-3 hidden sm:block'>Lorem ipsum dolor sit amet consectetur adipisicing elit. <br /> Nemo, aliquid!</p>
                
                     <div className='mt-5'>    <span className='px-5 py-3 bg-green-500 text-white rounded-2xl cursor-pointer hover:scale-105  '>Shop Now</span></div>

                </div>
            </div>
            
            <div className='w-full sm:w-[50%]    overflow-hidden '>
                <img className=' float-left h-full w-full object-cover  object-[center_10%]  ' src={assets.hero_img} alt="" />
            </div>
        </div>
    )
}

export default Hero
