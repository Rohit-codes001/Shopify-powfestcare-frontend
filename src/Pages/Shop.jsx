import React, { useContext, useEffect, useState } from 'react'
import { contextapi } from '../Components/Shopcontext'
import { FaAngleRight } from "react-icons/fa";

function Shop() {

    let { allproducts, setallproducts, duplicateproducts, navigate , addTocart } = useContext(contextapi)
    let [showfilterbox, setshowfilterbox] = useState(false)
    let [selectcategory, setselectcategory] = useState([])
    
    let [hoverid , sethoverid] = useState('')
    let [nextInamge, setnextimage] = useState('')


    function Hoverchnage(id) {

        allproducts.map((item) => {
            if (item._id === id) {
                sethoverid(id)
              
                setnextimage(item.image[1])
            }
        })
    }


    function toggle(e) {
        let value = e.target.value
        if (selectcategory.includes(value)) {

            setselectcategory(selectcategory.filter((item) => (item.toLowerCase() !== value.toLowerCase())))
        }
        else {

            setselectcategory([...selectcategory, value])

        }
    }

    function filterproducts() {

        let cp_allproducts = [...duplicateproducts]
        if (selectcategory.length > 0) {
            cp_allproducts = cp_allproducts.filter((item) => (selectcategory.includes(item.category)))
            console.log(cp_allproducts)
            setallproducts(cp_allproducts)

        } else {

            setallproducts(cp_allproducts)
        }

    }



    useEffect(() => {
        filterproducts()
    }, [selectcategory])



    return (
        <div className='flex flex-col sm:flex-row'>
            {/* filter section  */}

            <div>
                <p className='sm:hidden px-2 py-2 flex gap-2 items-center ' onClick={() => (setshowfilterbox(!showfilterbox))}>Filter <FaAngleRight className={`${showfilterbox ? 'rotate-90' : ''}`} /> </p>
                <div className={`${showfilterbox ? 'block' : 'hidden'} sm:block w-[200px] h-[200px] border border-gray-200 mt-5 ml-2 flex flex-col items-center gap-3 justify-center`}>
                    <p className='text-xl sm:text-2xl px-3 font-bold font-serif'>Categorys</p>
                    <ul >
                        <li className='mb-3 px-3'> <input onChange={toggle} type="checkbox" value={'Toys'} /> Toys </li>
                        <li className='mb-3 px-3'>  <input onChange={toggle} type="checkbox" value={'Clothes'} /> Clothes</li>
                        <li className='mb-3 px-3'> <input onChange={toggle} type="checkbox" value={'Mediceins'} /> Mediceins </li>
                    </ul>
                </div>
            </div>
            {/* show product section  */}

            <div className='flex-1 border ml-2 mt-5 mr-2'>
                <div className='grid grid-cols-2 sm:grid-cols-4 md:grid-cols-4'>
                    {
                        allproducts.length > 0 ? allproducts.map((items, index) => (
                            <div onClick={() => (navigate(`/proudctpreview/${items._id}`))} key={index} className='flex flex-row justify-around'>

                                <div className='h-[300px] w-[220px]  flex flex-col m-3 sm:m-1 sm:mb-3 shadow hover:scale-105 cursor-pointer   '>
                                    <div className='h-[200px] w-full bg-gray-200 '>
                                        <img onMouseEnter={()=>(Hoverchnage(items._id))} className='h-full w-full object-contain' src={hoverid === items._id ? nextInamge : items.image[0]} alt="" />
                                    </div>
                                    <p className='ml-2 text-[13px] sm:text-[16px]'>{items.name}</p>
                                    <p className='ml-2 mb-1'>price : ${items.price}</p>
                                    <div className='flex items-center justify-between mb-2'>
                                        <p className='sm:px-8 sm:py-2 px-3 py-2 border ml-2 rounded-xl sm:rounded-2xl bg-black text-white     hover:scale-105 cursor-pointer font-bold'  > Cart</p>
                                        <p className='sm:px-3 sm:py-2 px-3 py-2 border mr-2 rounded-xl sm:rounded-2xl bg-green-500 text-white hover:scale-105 cursor-pointer font-bold'>Buy </p>
                                    </div>
                                </div>
                            </div>
                        ))
                            : <div className='h-screen flex items-center justify-center '> <p className='font-bold font-serif'>Products not availble</p></div>
                    }
                </div>
            </div>
        </div>
    )
}

export default Shop
