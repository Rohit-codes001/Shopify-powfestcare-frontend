import React, { useContext, useEffect, useState } from 'react'
import { contextapi } from './Shopcontext'

function RelatedProducts({ category }) {
    let { allproducts , navigate } = useContext(contextapi)
    let [related, setrelated] = useState([])
   
    function findRelated() {
        let cp_prouducts = [...allproducts]
       
        
        if (cp_prouducts.length > 0) {
            cp_prouducts = cp_prouducts.filter((items) => {
                return items.category.toLowerCase() === category.toLowerCase()
            })
        }
        setrelated(cp_prouducts.slice(0, 5))

    }

    useEffect(() => {
        findRelated()
    }, [])

    return (

        <div className='grid sm:grid-cols-4 md:grid-cols-5 grid-cols-2 mt-10'>

            {
                related.length > 0 ? related.map((items, index) => (

                    <div className='flex flex-row justify-around'>
 
                        <div onClick={() => (navigate(`/proudctpreview/${items._id}`))} key={index} className='h-[300px] w-[220px]  flex flex-col m-3 sm:m-1 sm:mb-3 shadow hover:scale-105 cursor-pointer   '>
                            <div className='h-[200px] w-full bg-gray-200 '>
                                <img className='h-full w-full object-contain' src={items.image[0]} alt="" />
                            </div>
                            <p className='ml-2 text-[13px] sm:text-[16px]'>{items.name}</p>
                            <p className='ml-2 mb-1'>price : ${items.price}</p>
                            <div className='flex items-center justify-between mb-2'>
                                <p className='sm:px-8 sm:py-2 px-3 py-2 border ml-2 rounded-xl sm:rounded-2xl bg-black text-white     hover:scale-105 cursor-pointer font-bold'> Cart</p>
                                <p className='sm:px-3 sm:py-2 px-3 py-2 border mr-2 rounded-xl sm:rounded-2xl bg-green-500 text-white hover:scale-105 cursor-pointer font-bold'>Buy </p>
                            </div>
                        </div>
                    </div>

                )) : <p>Products not avilble</p>
            }

        </div>
    )
}

export default RelatedProducts
