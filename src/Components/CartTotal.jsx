import React, { useContext } from 'react'
import { contextapi } from './Shopcontext'
import Title from '../Components/Title'

function CartTotal({text1}) {
    
    let {cartTotal} = useContext(contextapi)
    return (
        <div className='flex flex-end flex-col max-w-[400px] px-10 py-10 sm:mx-10'>
            <div className='py-3'>
             <Title text1={text1} />
            </div>
            <div className='flex justify-between py-2'>
                <p className='text-[15px] sm:text-[20px] text-[#555555]'>Subtotal</p> <p className='text-[15px] sm:text-[20px] text-[#555555]'>INR {cartTotal()} </p>
              
            </div>
              <hr className='border-[#555555]' />
               <div className='flex justify-between py-2'>
                <p className='text-[15px] sm:text-[20px] text-[#555555]'>Shipping Fee</p> <p className='text-[15px] sm:text-[20px] text-[#555555]'>INR 10</p>
              
            </div>
              <hr className='border-[#555555]' />
               <div className='flex justify-between py-2'>
                <p className='text-[15px] sm:text-[20px] text-[#555555]'>Total</p> <p className='text-[15px] sm:text-[20px] text-[#555555]'>INR {cartTotal() + 10}</p>
               
            </div>
             <hr className='border-[#555555]' />

        </div>
    )
}

export default CartTotal
