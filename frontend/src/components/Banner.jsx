import React from 'react'
import banner from '../../public/baner.jpg'

const Banner = () => {
    return (
        <div className=''>
            {/* flex-col-reverse se mobile par image upar chali jayegi */}
            <div className='container mx-auto max-w-fit p-2 m-2 mt-2 rounded-md md:p-4 md:mt-6 flex flex-col-reverse md:flex-row'>

                {/* Text Content */}
                <div className='w-full md:w-1/2'>
                    <h1 className='p-2 md:p-4 rounded-md font-sans text-2xl md:text-3xl lg:text-4xl xl:text-6xl 2xl:text-8xl font-bold font-mono'>
                        WELCOME TO LEARN CODING FREE <br /> AND PAID
                        <span className='text-pink-500 focus:line-through font-bold font-mono text-xl'> CODING BOOKS!</span>
                    </h1>

                    <p className='ml-4 font-semibold mt-4 md:mt-8'>
                        In this web you have most famous and good teaching <br />
                        coding books. Many books are free and many books <br />
                        have paid. Some books are paid but some book have login <br />
                        need. This some book in no sign and free 0$
                    </p>

                    <input
                        type="text"
                        placeholder="Email..."
                        className="mt-12 mb-8 md:mb-12 ml-4 mr-4 w-full pl-8 pr-3 py-1 md:py-1.5 text-[11px] md:text-sm border border-gray-200 rounded-md bg-gray-50 outline-none focus:bg-white focus:border-indigo-400 transition-all shadow-sm focus:shadow-md"
                    />

                    <button className='mt-6 ml-4 bg-pink-600 text-white rounded shadow p-3 hover:bg-pink-500 font-serif text-xl'>
                        Get Started
                    </button>
                </div>

                {/* Image Section - Mobile pe ye order 1 ban jayega */}
                <div className='w-full md:w-1/2 md:ml-20 flex items-center justify-center mb-12 relative'>
                    <div className='h-auto w-full mb-12'>
                        <img className='w-full h-auto mb-12' src={banner} alt="Banner" />
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Banner