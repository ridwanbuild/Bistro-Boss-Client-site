import React from 'react'
import { Outlet } from 'react-router'
import Footer from '../Component/Reuseable/Footer'
import Navbar from '../Component/Reuseable/Navbar'


export default function Layout() {
  return (
    <div className=''>

      <Navbar></Navbar>
      <Outlet></Outlet>
      <Footer></Footer>

    </div>
  )
}
