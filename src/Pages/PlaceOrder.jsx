import React, { useContext, useEffect, useState } from 'react'
import Title from '../Components/Title'
import CartTotal from '../Components/cartTotal'
import { assets } from '../assets/assets'
import { contextapi } from '../Components/Shopcontext'

function PlaceOrder() {
  let {navigate} = useContext(contextapi)
    let [method , setmethod] = useState('COD')
    let [succesfuly , setsuccessfuly ] = useState(false)

     let [formdata , setformdata] = useState({
        firstName:"",
        lastName:"",
        email:"",
        street:"",
        city:"",
        zipcode:'',
        country:"",
        phoen:''

     })

     function onchnageHandler(e){
        try{

        let name = e.target.name
        let value = e.target.value
        setformdata(pre => ({...pre , [name]:value}))
        }catch(err){

        }
     }

     useEffect(()=>{
        console.log(formdata)
     },[formdata])



     function onsubmithandler(e){
        e.preventDefault()

     }


useEffect(()=>{
    console.log(succesfuly)
},[succesfuly])

    return (
        <div>
            {/* left side (upper side in phone) */}
            
            <div className=' w-screen sm:w-[50%]  flex items-center justify-center mt-5 '>
                <p className='flex items-center  gap-2 px-15'> <p className='text-2xl font-bold'>DELIVERY </p> <div className='h-[2px] w-[100px] border border-green-500'></div></p>
            </div>
            <form onSubmit={onsubmithandler} className='w-screen flex flex-col sm:flex-row  mt-5 '>

                <div className='w-full sm:w-[50%] '>
                    <div className='flex  items-center justify-around px-5 py-3'>
                        <input onChange={onchnageHandler} type="text" name='firstName' placeholder='Enter first name' required className='border border-gray-300  w-[45%] py-2 px-2 ' />
                        <input onChange={onchnageHandler} type="text" name='lastName' placeholder='Enter last name' required className='border border-gray-300  w-[45%] py-2 px-2 ' />

                    </div>
                    <div className='flex  items-center justify-around px-5 py-3'>
                        <input onChange={onchnageHandler} type="email" name='email' placeholder='Enter email' required className='border border-gray-300  w-[95%] py-2 px-2 ' />

                    </div>

                    <div className='flex  items-center justify-around px-5 py-3'>
                        <input onChange={onchnageHandler} type="text" name='street' placeholder='Enter street' required className='border border-gray-300  w-[95%] py-2 px-2 ' />

                    </div>
                    <div className='flex  items-center justify-around px-5 py-3'>
                        <input onChange={onchnageHandler} type="text" name='state' placeholder='Enter state' required className='border border-gray-300  w-[45%] py-2 px-2 ' />

                        <input onChange={onchnageHandler} type="text" name='city' placeholder='Enter city' required className='border border-gray-300  w-[45%] py-2 px-2 ' />

                    </div>
                    <div className='flex  items-center justify-around px-5 py-3'>
                        <input onChange={onchnageHandler} type="number" name='zipcode' placeholder='Enter Zip code' required className='border border-gray-300  w-[45%] py-2 px-2 ' />

                        <input onChange={onchnageHandler} type="text" name='country' placeholder='Enter Country' required className='border border-gray-300  w-[45%] py-2 px-2 ' />

                    </div>

                    <div className='flex  items-center justify-around px-5 py-3'>
                        <input onChange={onchnageHandler} type="number" name='phone' placeholder='Enter Phone' required className='border border-gray-300  w-[95%] py-2 px-2 ' />

                    </div>


                </div>



                {/* right side (down side in phone) */}
                <div className='w-full sm:w-[50%]'>
                    <CartTotal text1={"Total"} />
                    <div className=' w-full sm:w-[70%]  flex flex-col items-center justify-around  sm:flex-row  mb-4 '>

                        <p className='w-[300px] sm:w-[200px] flex items-center justify-center h-10 border '>
                            
                            <p  className={`h-3 w-3 rounded-[50%] border  border-gray-300 ${method === 'razorpay' ? 'bg-green-500' : ' '}`}></p>
                            <img onClick={()=>(setmethod('razorpay'))} className='h-5 mx-3' src={assets.razorpay_icon} alt="" /></p>

                        <p className='w-[300px] sm:w-[200px] flex items-center justify-center h-10 border mt-2 '>
                            
                            
                            <p className={`h-3 w-3 rounded-[50%] border  border-gray-300 ${method === 'COD' ? 'bg-green-500' : ' '}`}></p>
                            <p onClick={()=>(setmethod('COD'))} className='px-2'>Cash on delivery</p>
                        </p>
                    </div>
                    
                <div className='w-full flex items-center justify-around mb-5 ' >
                  <button  type='submit'  className=' bg-black text-white px-10 py-3 cursor-pointer sm:mr-4'>Order Now</button>
                    
                </div>
                </div>
                

            </form>


        </div>
    )
}

export default PlaceOrder
