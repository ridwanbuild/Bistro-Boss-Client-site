import React from 'react'
import HeroSection from '../Component/Home/HeroSection'
import OrderOnlineSlider from '../Component/Home/OrderOnlineSlider'
import FormOurMenu from '../Component/Home/PopularMenu'
import Reviews from '../Component/Home/Reviews'
import { Helmet } from 'react-helmet'


export default function Home() {
  return (
    <div>
      <Helmet>
        <title>Bistro | Home</title>
      </Helmet>
      


      <HeroSection></HeroSection>
      <OrderOnlineSlider></OrderOnlineSlider>
      <FormOurMenu></FormOurMenu>
      <Reviews></Reviews>

    </div>
  )
}
