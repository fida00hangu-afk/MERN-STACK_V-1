import { Link, Navigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import toast from 'react-hot-toast';



const Signup = () => {


    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    // ✅ onSubmit function add kiya
    const onSubmit = async (data) => {
        const userInfo = {
            username: data.username,
            email: data.email,
            password: data.password
        }

        await axios.post('http://localhost:3002/user/signup', userInfo)
            .then((res) => {
                res.data
                if (res.data) {
                    toast.success("User Signup Successfull")

                    setTimeout(() => {
                        window.location.href = '/'
                        localStorage.setItem("Users", JSON.stringify(res.data.newUser))
                    }, 1000);
                }
                < Navigate to='/' />

            }).catch((error) => {
                if (error.response) {
                    console.log(error);
                    toast.error(error.response.data.message)
                    setTimeout(() => {

                    }, 1000);
                }
            })

    };





    return (
        <div className='flex h-screen items-center justify-center w-full'>
            <div className=' container w-fit  p-6 md:p-10 bg-orange-100  rounded-md border backdrop-blur-lg '>
                <form onSubmit={handleSubmit(onSubmit)} >
                    <Link to='/' className='absolute right-2 font-extrabold  text-red-500 top-2 rounded-sm '>
                        ❌
                    </Link>

                    <h3 className='font-bold text-xl text-center text-indigo-800 '>
                        Signup
                    </h3>
                    {/* username */}
                    <div className='mt-4  space-y-2 w-full'>
                        <span>UserName</span><br />
                        <input type="text" placeholder='Enter username'
                            className='rounded-sm w-full outline-none px-4 py-2 shadow-md bg-gray-50'
                            {...register("username", { required: true })}
                        />
                        {/* ✅ error show */}
                        {errors.username && (
                            <span className="text-red-500 text-sm">
                                username is required
                            </span>
                        )}
                    </div>
                    {/*Email K lia */}
                    <div className='mt-4  space-y-2 w-full'>
                        <span>Email</span><br />
                        <input type="email" placeholder='Enter Email Here'
                            className='rounded-sm w-full outline-none px-4 py-2 shadow-md bg-gray-50'
                            {...register("email", { required: true })}
                        />
                        {/* Email Validation */}
                        {errors.email && (
                            <span className="text-red-500 text-sm">
                                Email is required
                            </span>
                        )}
                    </div>
                    {/*PasswordK lia */}
                    <div className='mt-4  space-y-2 w-full'>
                        <span>Password</span><br />
                        <input type="Password" placeholder='Password Email Here'
                            className=' rounded-sm w-full outline-none px-4 py-2 shadow-md bg-gray-50'
                            {...register("password", { required: true })}
                        />
                        {/* ✅ error show */}
                        {errors.password && (
                            <span className="text-red-500 text-sm">
                                Password is required
                            </span>
                        )}
                    </div>
                    {/*Button K lia */}
                    <div className=' p-2 m-2 h-fit flex items-center justify-center'>
                        <button type='submit' className=' cursor-pointer px-4 py-2  rounded-sm mb-4  shadow-md bg-red-500 hover:bg-red-700'>
                            Signup
                        </button>
                        <br />
                    </div>
                </form >
                <hr />
                <div>
                    <p className='text-center text-indigo-950 text-lg mt-2 md:mt-4 cursor-pointer'> have acount ?<Link to='/login'>
                        <span className='hover:underline cursor-pointer text-red-700 font-serif'>Login</span></Link></p>
                </div>

            </div>
        </div>
    )
}

export default Signup