import React, { useEffect, useState } from 'react'
import { FaAngleRight } from "react-icons/fa";
import { FaAngleLeft } from "react-icons/fa";

function Headerbar() {

    let [header, setheader] = useState([
        "BUY 1 GET ONE FREE",
        "DELIVERY FREE ON 1st ORDER",
        "WELCOME5 FOR 5% EXTRA OFF",
        "30% OFF ON 3 ORDERS FIRST TIME"
    ])

    let [count, setcount] = useState(0)

    useEffect(() => {
        let interval = setInterval(() => {
            setcount(prev => (prev + 1) % header.length)
        }, 5000)

        return () => clearInterval(interval) // cleanup
    }, [])

    return (
        <div className='flex items-center justify-center gap-3 h-[40px] shadow'>
            <p className='text-[#E07D45]'><FaAngleLeft/></p>
            <p className='text-[#E07D45]'>{header[count]}</p>
            <p className='text-[#E07D45]'><FaAngleRight/></p>
        </div>
    )
}

export default Headerbar