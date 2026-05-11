

const Card = (props) => {
    console.log(props.img, "props from Card");


    return (
        <div className='container w-full h-full shadow-2xl bg-transparent rounded-sm hover:scale-x-105 duration-200'>
            <div className='flex flex-col items-center shadow-md rounded w-fit h-fit container p-2 md:6 m-2 md:m-6 gb-gray-300' >
                <img className='h-60   rounded shadow ' src={props.img} alt="card" />
                <div>
                    <h2 className=' w-full text-xl text-center font-semibold    bg-green-500 px-4 py-2 rounded-sm shadow-md my-4 '>Buy Now <span className='text-red-500'>100%free</span></h2>
                </div>
            </div>

        </div>
    )
}

export default Card