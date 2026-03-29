import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { contextapi } from './Shopcontext'
import { assets } from '../assets/assets'
import RelatedProducts from './RelatedProducts'
function ProductPreview() {

    let { productId } = useParams()
    let { duplicateproducts, addTocart } = useContext(contextapi)
    let [findproduct, setfindproduct] = useState(false)
    let [productimage, setprodcutimage] = useState('')
    let [size, setsize] = useState('')


    function findproductUingId() {
        duplicateproducts.map((item) => {
            if (item._id === productId) {
                setfindproduct(item)
                setprodcutimage(item.image[0])
            }
            return null
        })

    }

    useEffect(() => {
        findproductUingId()
    }, [productId])

    useEffect(() => {
        console.log(findproduct)
    }, [findproduct])


    return findproduct ? (
        <div >
            {/* upper section */}
            <div className='flex flex-col items-center sm:flex-row items-center w-screen h-[95vh] sm:h-[40vh] md:h-[80vh] '>
                {/* left section */}
                <div className='w-full sm:w-[50%] h-[500px] sm:h-full '>
                    <div className='w-full h-[70%] flex flex-col  items-center justify-around sm:h-full sm:flex-row  ' >
                        <div className=' h-[90%] w-[80%] mt-2 sm:h-[400px] sm:w-[350px] sm:ml-[50px]  bg-gray-200 shadow'>
                            <img className=' h-[100%] w-[100%] sm:h-[400px] sm:w-[350px] sm:ml-[50px]flex items-center justify-center   ' src={productimage} alt="" />
                        </div>
                        {/*   all images   */}
                        <div className='flex sm:flex-col items-center justify-center gap-3 h-[80px] w-[350px] sm:h-[400px] sm:w-[90px] mt-5 sm:mt-1  '>
                            {

                                findproduct.image.map((item) => (<img onClick={() => (setprodcutimage(item))} className='  h-full  sm:h-[100px] w-[80px] object-cover border  ' src={item} alt="" />))
                            }
                        </div>


                    </div>



                </div>
                {/* right section */}
                <div className='w-full sm:w-[50%] flex flex-col gap-2 items-start'>
                    <p className='px-3 text-xl font-bold '>{findproduct.name}</p>
                    <p className='flex items-center  gap-2 px-3'><img className='h-6 w-6 h-3 w-3' src={assets.statr_icon} alt="" /> <img className='h-6 w-6 h-3 w-3' src={assets.statr_icon} alt="" /><img className='h-6 w-6 h-3 w-3' src={assets.statr_icon} alt="" /><img className='h-6 w-6 h-3 w-3' src={assets.statr_icon} alt="" /><img className='h-6 w-6 h-3 w-3' src={assets.star_dull_icon} alt="" /> <p className='text-[13px] sm:text-xl'>(22)</p></p>
                    <p className='px-3 text-[13px]'>{findproduct.description}</p>
                    <div className=' px-1 w-full sm:w-[50%] flex items-center gap-3 pl-3 sm:ml-1 mb-3 '>{findproduct.size.map((item) => (<p onClick={() => (setsize(item))} className={`px-2 py-1 bg-gray-200 cursor-pointer ${size === item ? 'border border-black' : ''}`}>{item}</p>))}</div>
                    <p className='w-full sm:w-[50%] flex items-center  justify-around'><p onClick={() => (addTocart(size, findproduct._id))} className='px-3 py-2 border border-black rounded-2xl cursor-pointer'>Add to cart </p>
                        <p className='px-3 py-2 bg-yellow-400 rounded-2xl cursor-pointer'>Buy at INR {findproduct.price} </p></p>
                </div>
            </div>

            {/* down section */}

            <div className='py-10'>
                <div className='flex gap-4 px-2 '>
                    <button className='  py-4 px-10 border border-[#D0D0D0] sm:w-[170px] '  >Description</button>
                    <button className='  py-4 px-8  bg-[#D0D0D0]'> Reviews (122) </button>
                </div>

                <div className='flex items-center flex-col gap-4 border border-[#D0D0D0] py-2 px-2 my-2 mx-2 sm:py-6 md:py-10 lg:py-12 '>
                    <p className='px-4 sm:leading-[28px] tracking-[0% text-[#555555] '>An e-commerce website is an online platform that facilitates the buying and selling of products or services over the internet.
                        It serves as a virtual marketplace where businesses and individuals can showcase their products,
                        interact with customers, and conduct transactions without the need for a physical presence. E-commerce websites have gained
                        immense popularity due to their
                        convenience, accessibility, and the global reach
                        they offer.</p>

                    <p className='px-4 sm:leading-[28px] tracking-[0% text-[#555555]'>E-commerce websites typically display products or services along with detailed descriptions,
                        images, prices, and any available variations (e.g., sizes, colors). Each product usually has
                        its own dedicated page with relevant information.</p>
                </div>


                {/*  Related products */}

                <div className='py-5 flex items-center sm:flex-col'>
                    <div className='flex w-screen  items-center justify-around '> {/*  title */}
                        <div className='flex'>

                            <p className='text-[30px] px-2 sm:text-[40px] text-[#707070] '>Related   </p>
                            <p className='text-[30px] px-2 sm:text-[40px] flex items-center gap-2 '>Products <div className='h-[2px] w-[50px] border'></div></p>
                        </div>
                    </div>

                </div>
                <div >
                    {/* show related  products   */}
                    <RelatedProducts category={findproduct.category} />
                </div>


            </div>
        </div>
    ) : <p>no data avilble</p>
}

export default ProductPreview
