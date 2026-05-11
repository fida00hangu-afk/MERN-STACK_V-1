import Nav from './Nav.jsx'
import { useForm } from 'react-hook-form'


const ContectUs = () => {

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm()

    const onSubmit = (data) => {
        console.log(data);

    }

    return (
        <div>
            <Nav />
            <div className='flex items-center justify-center mt-20'>
                <div className=' h-screen w-screen lg:h-200 lg:w-150 p-10 m-10  gap-4 '>
                    <div className='mb-10 '>
                        <h1 className=' text-2xl lg:text-4xl font-bold text-center text-pink-600'>
                            This Is  <span className='text-pink-400'> Contect US </span> page
                        </h1>
                        <p className='text-center text-xl font-sans '>if you wanna be contect <br />
                            Leave you <span className='text-gra'>review in The Form</span> </p>
                    </div>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <h1 className='text-xl lg:text-2xl text-ceter font-semibold text-cyan-500'>
                            Contect US <span className='text-sm text-orange-400 mb-10'> form</span>
                        </h1>
                        <div className=''>
                            <ul>
                                <label className='text-md font-normal' htmlFor="Name">Name</label>

                                <li>
                                    <input placeholder='Enter Your Name ' type="text"
                                        className='h-10 w-full border outline-none p-2'
                                        {...register("name", { required: true })}
                                    />
                                    {errors.name && (
                                        <span className="text-blue-700 font-semibold text-sm">
                                            Dear User Enter Name To Submit form
                                        </span>
                                    )}
                                </li>
                                <label className='text-md font-normal' htmlFor="email">Email</label>
                                <li>
                                    <input type="email"
                                        placeholder='Enter your Email '
                                        className='h-10 w-full border outline-none p-2'
                                        {...register("email", { required: true })}
                                    />
                                    {errors.email && (
                                        <span className="text-blue-700 font-semibold text-sm">
                                            Dear User Enter email To Submit
                                        </span>
                                    )}
                                </li>

                            </ul>
                        </div>
                        <div>
                            <label htmlFor="Message">Message</label>
                            <input type="text" placeholder='Enter Message Here'
                                className=' h-30 w-full border p-2 text-top'
                                {...register("message", { required: true })}
                            />
                            {errors.message && (
                                <span className="text-blue-700 font-semibold text-sm">
                                    Dear User Enter Message To Submit you reveiw
                                </span>
                            )}
                        </div>
                        <button
                            className='px-4 py-2 bg-blue-700 rounded-md outline-none hover:bg-blue-800 text-white mt-6'
                            type='submit'>
                            Submit
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default ContectUs