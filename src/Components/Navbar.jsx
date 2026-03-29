import React, { useContext, useState } from 'react'
import { TiShoppingCart } from "react-icons/ti";
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets';
import { RiMenu3Fill } from "react-icons/ri";
import { contextapi } from './Shopcontext';

function Navbar() {
    let [sidebar , setsidebar] = useState(false)
    let {cartCount , navigate} = useContext(contextapi)
    return (
        <div >
             <div className={`h-screen w-screen  ${sidebar ? 'block' : 'hidden'}`} >
                <p className='px-2 py-2 text-blue' onClick={()=>(setsidebar(!sidebar))}> back</p>
                
            <ul className='flex flex-col itemd-center gap-4  '>
                <NavLink to="/"  >
                    <p className='px-2 py-2 shadow' onClick={()=>(setsidebar(!sidebar))}>Home</p>
                    <hr className='hidden w-8 h-[1.5px] border border-green-500' />
                </NavLink>
                <NavLink to="/shop"  >
                    <p className='px-2 py-2 shadow' onClick={()=>(setsidebar(!sidebar))}>Shop</p>
                    <hr className='hidden w-8 h-[1.5px] border border-green-500' />
                </NavLink>
                <NavLink to="/orders" >
                    <p className='px-2 py-2 shadow' onClick={()=>(setsidebar(!sidebar))}>Orders</p>
                    <hr className='hidden w-8 h-[1.5px] border border-green-500' />
                </NavLink>
                <NavLink to="/about"  >
                    <p className='px-2 py-2 shadow' onClick={()=>(setsidebar(!sidebar))}>About</p>
                    <hr className='hidden w-8 h-[1.5px] border border-green-500' />
                </NavLink>
                <NavLink to="contact"  >
                    <p className='px-2 py-2 shadow' onClick={()=>(setsidebar(!sidebar))}>Contact</p>
                    <hr className='hidden w-8 h-[1.5px] border border-green-500' />
                </NavLink>
                <NavLink to="blog"  >
                    <p className='px-2 py-2 shadow' onClick={()=>(setsidebar(!sidebar))}>Blog</p>
                    <hr className='hidden w-8 h-[1.5px] border border-green-500 ' />
                </NavLink>
            </ul>

            </div>

             <div className='flex items-center justify-around border h-[56px] sm:h-[65px] bg-black text-white'>
                
                <div className='h-full w-30  overflow-hidden flex items-center justify-center'>
            <img className=' h-[100px] sm:h-[200px]' src={assets.navbar_logo2} alt="" /></div>

            <ul className='flex itemd-center gap-4  '>
                <NavLink to="/" className="hidden sm:block" >
                    <p>Home</p>
                    <hr className='hidden w-8 h-[1.5px] border border-green-500' />
                </NavLink>
                <NavLink to="/shop" className="hidden sm:block" >
                    <p>Shop</p>
                    <hr className='hidden w-8 h-[1.5px] border border-green-500' />
                </NavLink>
                <NavLink to="/orders" className="hidden sm:block" >
                    <p>Orders</p>
                    <hr className='hidden w-8 h-[1.5px] border border-green-500' />
                </NavLink>
                <NavLink to="/about" className="hidden sm:block" >
                    <p>About</p>
                    <hr className='hidden w-8 h-[1.5px] border border-green-500' />
                </NavLink>
                <NavLink to="contact" className="hidden sm:block" >
                    <p>Contact</p>
                    <hr className='hidden w-8 h-[1.5px] border border-green-500' />
                </NavLink>
            </ul>
            <div className='flex items-center gap-8 '>

                <p className='cursor-pointer text-xl sm:text-[40px] absalute flex  '>  <span className='relative left-9  text-[15px] bg-green-500 test-white rounded-[50%] bg-greeen-500 h-5 w-5 flex items-center justify-center font-bold'>{cartCount()}</span><TiShoppingCart onClick={()=>(navigate('/cart'))} /> </p>
                <p className='sm:hidden'onClick={()=>(setsidebar(!sidebar))} ><RiMenu3Fill /> </p>
            </div>
             </div>
           
        </div>
    )
}

export default Navbar
