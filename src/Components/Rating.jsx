import React, { useState } from 'react'
import { assets } from '../assets/assets'

function Rating() {
    let [name, setname] = useState([
        { name: "Rohit", image: assets.model1 },
        { name: "Suman", image: assets.model2 },
        { name: "Anjali", image: assets.model3 },
        { name: "Surya", image: assets.model4 },
        { name: "Sandeep", image: assets.model4 }])


    console.log(name.length)
    return (


        <div className='grid grid-cols-2 sm:grid-cols-5 mt-10 '>
            {
                name.length > 0 ? name.map((items, index) => (


                    <div key={index} className='flex flex-row justify-around'>

                        <div className='h-[300px] w-[160px] sm:w-[200px] '>
                            <div className='flex flex-col gap-2 shadow '>
                                <p className='py-3 px-2 flex gap-1'>
                                    {name.map((item, index) => (<img key={index} className='h-4 w-4 sm:h-6 sm:w-6' src={assets.statr_icon} alt="" />))}
                                </p>
                                <p className='pl-2 pb-2'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Deleniti sequi dicta repellat eius quo perferendis eos similique?
                                </p>
                            </div>

                            <div className='flex items-center gap-2 mt-2'>
                                <div className='h-10 w-10 rounded-[50%] border ml-2 '>
                                    <img className='h-full w-full object-cover rounded-[50%]' src={items.image} alt="" />
                                </div>
                                <p className='font-bold'>{items.name}</p>
                            </div>
                        </div>

                    </div>

                )) : " NO user Rating"
            }
        </div>

    )
}

export default Rating
