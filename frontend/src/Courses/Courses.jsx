import React from 'react'
import Nav from '../components/Nav.jsx'
import { Footer } from '../components/Footer.jsx'
import Course from '../components/Course.jsx'



const Courses = () => {

    return (
        <>

            <Nav />
            <div className='min-h-screen'>
                <Course />
            </div>
            <Footer />


        </>
    )
}

export default Courses