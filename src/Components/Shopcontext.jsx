import React, { createContext, useEffect, useState } from 'react'
import { products } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

  export let contextapi = createContext()
function Shopcontext(props) {
    let navigate = useNavigate()
    let [allproducts , setallproducts] = useState(products)
    let [duplicateproducts , setduplicateproducts] = useState(products) 
    let [search , setsearch] = useState('')
    let [showsearch , setshowsearch ] = useState(true)
    let [cartItems , setcartItems] = useState({})


    function addTocart(size , productId){
        
                 if(!size){
                    toast.error('Please Select a size')
                    return 
                 }

                 let cartdata = structuredClone(cartItems)

             if(cartdata[productId]){
                if(cartdata[productId][size]){
                    cartdata[productId][size] += 1
                }else{
                    cartdata[productId][size] = 1
                }
             }else{
                cartdata[productId] = {}
                cartdata[productId][size] = 1
             }
             
             setcartItems(cartdata)
             toast.success('Added to cart')

    }



    function cartCount(){
        let count = 0
        for(let key in cartItems){
            for(let keys in cartItems[key]){
                count += cartItems[key][keys]
            }
        }
        return count
    }



    useEffect(()=>{
        cartCount();
        console.log(cartItems)
    },[cartItems])

function cartTotal() {
    let totalAmount =0;
    for(let productId in cartItems){
        let productInfo = allproducts.find((product)=>{
       return  product._id === productId
        })
        
        try{
            for(let sizeq in cartItems[productId]){
                totalAmount += productInfo.price * cartItems[productId][sizeq]
            }

        }catch(err){

        }

    }
    return totalAmount
}

     

    async function updatequantity(prodcutId, size, quantity) {
        let cartdata = structuredClone(cartItems)
        cartdata[prodcutId][size] = quantity
     setcartItems(cartdata)
        
     }



    useEffect(()=>{
        console.log(cartTotal())
    },[cartItems])


             let globaldata ={
                allproducts,
                setallproducts,
                duplicateproducts,
                search ,
                 setsearch,
                 showsearch ,
                  setshowsearch,
                  navigate,
                  addTocart,
                  cartCount,
                  cartItems,
                  cartTotal,
                  updatequantity

             }

    return (

        <div>
            <contextapi.Provider value={globaldata}>
                {props.children}
            </contextapi.Provider>
        </div>
    )
}

export default Shopcontext
