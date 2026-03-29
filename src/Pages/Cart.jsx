import React, { useContext, useEffect, useState } from 'react'
import { contextapi } from '../Components/Shopcontext'
import { MdDelete } from "react-icons/md";
import CartTotal from '../Components/CartTotal'


function Cart() {


    let { cartItems, allproducts, navigate ,updatequantity,cartCount} = useContext(contextapi)
    let [cartproducts, setcartproducts] = useState([])
    let  [quantity, setquantity] = useState()


    useEffect(() => {
        if (allproducts.length > 0) {

            let temp = []
            for (let key in cartItems) {
                for (let keys in cartItems[key]) {
                    if (cartItems[key][keys]) {
                        temp.push({
                            _id: key,
                            size: keys,
                            quantity: cartItems[key][keys]
                        })
                    }
                }
            }
            setcartproducts(temp)
        }
    }, [cartItems, allproducts])



    return (
        <div>
            <h1 className='text-xl sm:text-2xl px-10 py-5 font-bold'>Shopping Cart</h1>
            <div className='flex items-center justify-between shadow py-5'>
                <p className='px-4 text-[13px] sm:text-xl'>You have {cartCount()} products in your cart</p>
                <p className='flex gap-1 px-4 text-[13px] sm:text-xl '>Expected delivery : <p>Friday</p></p>
            </div>
            <div className='grid grid-cols-[7fr_3fr] px-2 '>
                <p className='px-4 text-xl'>  Products </p>  <p >Remove</p>
            </div>
            <div>

                {
                    cartproducts.map((items, index) => {
                        let productinfo = allproducts.find(item => item._id === items._id)
                        return <div key={index} className='grid grid-cols-[7fr_3fr] px-2 items-center py-4'>
                            <div className='flex gap-2 items-center px-4'>
                                <div className='w-16 h-20  px-2'>
                                    <img className="h-full w-full object-cover" src={productinfo.image[0]} alt="" />
                                </div>
                                <div>
                                    <p className='text-[10px] flex sm:text-xl'>{productinfo.name}</p>
                                    <p className='sm:text-xl'> size : {items.size}</p>
                                    <p className='sm:text-xl'> Price : {productinfo.price}</p>
                                </div>
                            </div>


                            <p className='text-2xl cursor-pointer'><MdDelete /></p>
                        </div>
                    })
                }
            </div>

            <div onClick={() => (navigate('/place-order'))} className='w-full sm:w-[50%] mb-5 '>
                <CartTotal text1={"Cart"} />

                <div className='w-full flex items-center justify-around ' >
                    <p className=' bg-black text-white px-2 py-3 cursor-pointer sm:mr-4'>Proceed checkout</p>
                </div>
            </div>
        </div>
    )
}

export default Cart
