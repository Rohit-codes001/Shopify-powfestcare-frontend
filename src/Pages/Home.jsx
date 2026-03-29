import React from 'react'
import Headerbar from '../Components/Headerbar'
import Hero from '../Components/Hero'
import Title from '../Components/Title'
import Card from '../Components/Card'
import Benift from '../Components/Benift'
import Footer from '../Components/Footer'
import Rating from '../Components/Rating'
import Subscribe from '../Components/Subscribe'
function Home() {
    return (
        <div>
            <Hero/>
            <Title text1={"Best Seller Products"}/>
            <Card/>
            <Title text1={"Testimonials"}/>
            <Rating/>
            <Title text1={"Our Policy"} />
            <Benift/>
        </div>
    )
}

export default Home
