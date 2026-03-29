import React, { useContext, useEffect } from 'react'
import {useLocation} from 'react-router-dom'
import { contextapi } from './Shopcontext'
import { assets } from '../assets/assets'

function Searchbar() {


    let { search ,    setsearch, showsearch , setshowsearch , allproducts , setallproducts ,  duplicateproducts} = useContext(contextapi)
    let location = useLocation()

     function  searching(){
           let cp_products = [...duplicateproducts]
           if(search){
            cp_products = cp_products.filter((items)=>(items.name.toLowerCase().includes(search.toLowerCase())))
            setallproducts(cp_products)
           }else{
            setallproducts(cp_products)
           }
     }
      useEffect(()=>{
        searching()
      },[search])





    return showsearch && location.pathname.includes('/shop') ?  (
       <div className='bg-grey-50  flex items-center justify-around'>
             <div className='w-3/4 border-b border-t bg-grey-50 flex items-center justify-around py-6 px-6 mt-4 mb-4 '>
               
               <div className='flex items-center gap-4'>
                 <input value={search} onChange={(e)=>(setsearch(e.target.value))} className='rounded-2xl text-center py-2 px-1 sm:px-10 outline-none border'  type="text" placeholder='Search' />
                <img onClick={()=>(setshowsearch(!showsearch))} className='h-[10px] sm:h-[20px]' src={assets.cross_icon} alt="" /></div>
             </div>

        </div>
    ) : null
}

export default Searchbar
