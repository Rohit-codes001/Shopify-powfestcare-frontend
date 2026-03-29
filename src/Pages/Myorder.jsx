import React from 'react'
import { assets } from '../assets/assets'
function Myorder() {
    return (
        <div className='flex flex-col justify-center'>
            <p>My orders</p>
            <div className='py-4 px-2  border-t border-b border-gray-300 flex flex-col sm:flex-row md:items-center md:justify-between gap-4 mt-3 sm:ml-10 sm:mr-10 '>
                <div className='flex items-center gap-3'>

                    {/* right side in laptop and upper side in phone */}
                    <div className=' h-14 w-10   sm:h-20 sm:w-16'>
                        <img className='h-full w-full object-contain bg-gray-200' src={assets.p_img13_1} alt="" />
                    </div>
                    <div>
                        <p className=' text-[14px]  font-bold'>dog best products </p>
                        <p className='flex items-center text-[15px]  font-bold gap-2'><p>INR 299 </p> <p >quantity 1  size M</p> </p>
                        <p className='  font-bold'>Date : 10/2/2026</p>
                        <p className='  font-bold'>Payment COD</p>
                    </div>

                </div>
                <div className='flex items-center justify-around sm:gap-20'>
                    {/* left side in laptop and bottom side in phone */}
                    <p className='flex gap-2 items-center justify-center'>Order Placed <p className='h-[10px] w-[10px] rounded-[50%] bg-green-500'></p></p>
                    <p className='bg-yellow-500  font-bold px-5 py-1 cursor-pointer hover:scale-100'>Tract</p>
                </div>

            </div>
        </div> 
    )
}

export default Myorder
