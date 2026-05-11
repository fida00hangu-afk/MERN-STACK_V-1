
import { useState, useEffect } from 'react'
import Logo from '../assets/logo.png'
import { Link } from 'react-router-dom'
import Logout from './Logout'
import { useAuth } from '../context/AuthProvider'


const Nav = () => {

    const [AuthUser, setAuthUser] = useAuth()
    console.log(AuthUser, "auth user info");

    const [sticky, setSticky] = useState(false)
    const [theme, setTheme] = useState("light")
    const [isDrawerOpen, setisDrawerOpen] = useState(false)

    const navigatoin = [
        { title: "Home", path: '/' },
        { title: "Courses", path: "/course" },
        { title: "About", path: '#' },
        { title: "Contect US", path: '/contect' },
    ]

    // ✅ LOAD THEME
    useEffect(() => {
        const savedTheme = localStorage.getItem("theme") || "light"
        setTheme(savedTheme)
    }, [])

    // ✅ APPLY THEME (GLOBAL)
    useEffect(() => {
        const root = document.documentElement

        if (theme === "dark") {
            root.classList.add("dark")
        } else {
            root.classList.remove("dark")
        }

        localStorage.setItem("theme", theme)
    }, [theme])

    // ✅ TOGGLE THEME
    const toggleTheme = () => {
        setTheme(prev => prev === "light" ? "dark" : "light")
    }

    // ✅ STICKY NAV
    useEffect(() => {
        const handlerScroll = () => {
            setSticky(window.scrollY > 0)
        }
        window.addEventListener('scroll', handlerScroll)
        return () => window.removeEventListener('scroll', handlerScroll)
    }, [])

    // stiicky  k lia

    useEffect(() => {
        const handlerScroll = () => {
            setSticky(window.scrollY > 0)
        }
        window.addEventListener('scroll', handlerScroll)
        return () => (window.removeEventListener('scroll', handlerScroll))
    }, [])


    return (
        <div className={`fixed top-0 left-0 right-0 w-screen h-30 z-50 ${sticky ? "shadow-2xl shadow-gray-900" : ""}`}>
            <div className='bg-gray-800 '>
                <nav className='flex flex-row flex-nowrap items-center  px-4 py-2 gap-10 h-30 w-screen'>
                    {/* Logo K lia */}
                    <div className='flex flex-row w-full h-full items-center gap-2 md:justify-center'>
                        <div className=''>
                            <img className='md:h-30 h-20' src={Logo} alt="logo" />

                        </div>
                        <div className=''>
                            <h1 className='text-pink-500 text-md md:text-2xl font-bold '>
                                Quick Book <span className='md:text-xl text-sm text-white'>Store</span>
                            </h1>
                        </div>
                        <div className=''>
                            <input
                                className='bg-gray-700 w-40 px-4 py-2 rounded-md outline-none shadow-md text-white focus:text-white'
                                type="search" placeholder='Q seacrh Courses' />
                        </div>
                        <div>
                            {/* MOBILE MENU */}
                            <button
                                className="lg:hidden p-2 text-amber-50"
                                onClick={() => setisDrawerOpen(true)}
                            >
                                ☰
                            </button>
                        </div>

                        {/* ✅ SIDEBAR (ONLY MOBILE NOW) */}
                        <div className={`fixed top-0 right-0 left-40 h-full  bg-white dark:bg-gray-300 transform transition ${isDrawerOpen ? "translate-x-0" : "translate-x-full"
                            } lg:hidden`}>

                            <div className="p-5">
                                <button onClick={() => setisDrawerOpen(false)}>❌</button>

                                <ul className="mt-6 space-y-3">
                                    {navigatoin.map((item, idx) => (
                                        <li key={idx}>
                                            <a
                                                href={item.path}
                                                className="block p-3 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
                                            >
                                                {item.title}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                                <div className='mt-30'>
                                    <ul>
                                        <Link to='/login'>
                                            <li>
                                                <button className='px-4 py-2 text-normal border rounded-md bg-black  text-white'>
                                                    Login
                                                </button>
                                            </li>
                                        </Link>
                                        <Link to='/signup'>
                                            <li>
                                                <button className='px-4 py-2 bg-blue-700 rounded-md text-white hover:bg-green-600 text-xl border'>
                                                    Register
                                                </button>
                                            </li>
                                        </Link>
                                    </ul>
                                </div>

                            </div>
                        </div>
                    </div>

                    <div className='hidden md:flex w-full h-full  flex-row  items-center gap-2 justify-center'>

                        <div>
                            {
                                navigatoin.map((item, idx) => (
                                    <a href={item.path}>
                                        <button key={idx} className=' px-4 py-2 rounded-md hover:bg-green-600 text-white'>
                                            {item.title}
                                        </button>
                                    </a>
                                ))
                            }
                        </div>
                        <div  >

                            <h1 onClick={toggleTheme} className='text-xl text-black'>

                                {theme === "light" ? (
                                    // 🌙 DARK MODE ICON
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-700">
                                        <path stroke="currentColor" strokeWidth="2" fill="none"
                                            d="M21 12.79A9 9 0 0111.21 3c0 .34-.02.67-.05 1A7 7 0 1012 21a9 9 0 009-8.21z" />
                                    </svg>
                                ) : (
                                    // ☀️ LIGHT MODE ICON
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-yellow-400">
                                        <path stroke="currentColor" strokeWidth="2" fill="none"
                                            d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.36 6.36l-1.41-1.41M6.05 6.05L4.64 4.64" />
                                    </svg>
                                )}
                            </h1>
                        </div>
                        {
                            AuthUser ? <Logout /> : <div className=''>


                                <Link to='/login'>
                                    <button className='border-black px-4 py-2 text-center text-xl font-semibold text-white hover:text-black rounded-sm hover:bg-amber-400 mr-2'>
                                        Login
                                    </button>
                                </Link>

                                <Link to='/signup'>
                                    <button className='px-4 py-2 bg-green-600 rounded-sm text-white hover:bg-green-300 hover:text-black text-xl border'>
                                        Register
                                    </button>
                                </Link>
                            </div>
                        }



                    </div>


                </nav>
            </div>
        </div>
    )
}

export default Nav









