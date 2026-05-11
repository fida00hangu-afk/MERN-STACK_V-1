import axios from 'axios'
import { Link, } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast';

const Login = () => {


    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    // ✅ onSubmit function add kiya
    const onSubmit = async (data) => {
        const userInfo = {
            email: data.email,
            password: data.password
        }

        await axios.post('http://localhost:3002/user/login', userInfo)
            .then((res) => {
                res.data
                console.log(res.data, "data from res backend");
                if (res.data) {
                    toast.success("User login Success")
                    setTimeout(() => {
                        localStorage.setItem("Users", JSON.stringify(res.data.user))
                        window.location.href = '/'
                    }, 1000)
                }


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
        <div className='shadow-2xl flex h-screen items-center justify-center'>

            {/* ✅ dialog open kiya */}

            <div className='modal-box p-6 md:p-10 bg-orange-100 items-center justify-center rounded-md border backdrop-blur-lg'>

                <form onSubmit={handleSubmit(onSubmit)}>

                    <Link to='/'>
                        {/* ✅ type="button" add kiya */}
                        <button

                            className='absolute right-2 font-extrabold text-red-500 top-2 rounded-sm'>
                            ❌
                        </button>
                    </Link>

                    <h3 className='font-bold text-xl text-center text-indigo-800'>
                        Login
                    </h3>

                    {/* Email */}
                    <div className='mt-4 space-y-2 w-full'>
                        <span>Email</span><br />
                        <input
                            type="email"
                            placeholder='Enter Email Here'
                            className='rounded-sm w-full outline-none px-4 py-2 shadow-md bg-gray-50'
                            {...register("email", { required: true })}
                        />
                        {/* ✅ error show */}
                        {errors.email && (
                            <span className="text-red-500 text-sm">
                                Email is required
                            </span>
                        )}
                    </div>

                    {/* Password */}
                    <div className='mt-4 space-y-2 w-full text-black'>
                        <span>password</span><br />
                        <input
                            type="password"
                            placeholder='Enter Password Here'
                            className='text-black rounded-sm w-full outline-none px-4 py-2 shadow-md bg-gray-50'
                            {...register("password", { required: true })}
                        />
                        {/* ✅ error show */}
                        {errors.password && (
                            <span className="text-red-500 text-sm">
                                Password is required
                            </span>
                        )}
                    </div>

                    {/* Button */}
                    <div className='p-2 m-2'>
                        {/* ✅ type="submit" */}
                        <button
                            type="submit"
                            className='cursor-pointer px-4 py-2 ml-20 rounded-sm mb-4 shadow-md bg-red-500 hover:bg-red-700 text-white'>
                            Login
                        </button>

                        <br />
                        <hr />

                        <p className='text-center text-indigo-950 text-lg mt-2 md:mt-4'>
                            Didn't have an account?
                            <Link to='/Signup'>
                                <span className='hover:underline cursor-pointer text-red-700 font-serif ml-1'>
                                    Signup
                                </span>
                            </Link>
                        </p>
                    </div>

                </form>

            </div>
        </div>
    )
}

export default Login