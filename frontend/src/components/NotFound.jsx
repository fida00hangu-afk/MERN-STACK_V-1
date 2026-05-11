import React from 'react'
import toast from 'react-hot-toast'

const NotFound = () => {
    return (
        <div>
            <div className='h-screen w-screen flex items-center flex-col justify-center bg-gray-800 '>
                <h1 className='lg:text-5xl text-2xl font-bold text-pink-500'>
                    404
                </h1>
                <h2 className='lg:text-5xl text-2xl font-semibold text-pink-700'>
                    Not Found
                </h2>
                <button
                    onClick={() => {
                        window.location.href = '/'
                        toast.success("!Welcome Back to Home")
                    }}
                    className='px-4 py-2 text-md shadow-md bg-orange-300 hover:bg-amber-400 mt-10'>
                    Back to web
                </button>
            </div>
        </div>
    )
}

export default NotFound