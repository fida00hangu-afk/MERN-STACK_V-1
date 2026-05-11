import { useEffect, useState } from "react";
import axios from 'axios'




export default function Freebook() {

    const [book, setBook] = useState([])

    useEffect(() => {
        const geBook = async () => {
            try {
                const res = await axios.get('http://localhost:3002/book')
                const data = res.data.filter((list) => list.categary === "free")
                console.log(data, "data from backend");
                setBook(data)
            } catch (error) {
                console.log(error);
            }
        }
        geBook()
    }, [])



    // currentIndex state zaroori hai taake pata chale abhi kaun si image visible hai
    const [currentIndex, setCurrentIndex] = useState(0);

    // useEffect zaroori hai taake har 3 second baad slide change ho
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % setBook.length);
        }, 1000); // 3s baad slide change
        return () => clearInterval(interval); // cleanup zaroori hai warna memory leak hoga
    }, []);

    return (
        <div>
            <div>
                <div>
                    <h1 className="ml-6 mt- 4 mb-12 md:mt-6  md:m8 text-xl md:text-2xl text-shadow-red-500 text-bold font-semibold hover:underline hover:text-shadow-red-500">
                        Free ofered Courses
                    </h1>
                    <p className="mb-6 ml-4 md:ml-8">We offers some free books abd som pai boook so thhata all books are free but im naver get pai of at</p>
                </div>


                <div className="relative w-150 max-w-4xl mx-auto overflow-hidden rounded-sm shadow-lg">
                    {/* Slider images */}
                    <div
                        className="flex transition-transform duration-1000 ease-in-out w-fit h-fit z-50"
                        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                    >

                        {
                            book.map((item, idx) => (
                                <img className="sm:h-88 sm:w-screen " src={item.image} key={idx} alt="" />
                            ))
                        }

                    </div>

                    {/* Dots indicators */}
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-3">
                        {book.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrentIndex(idx)} // dot pe click karne se us image pe chale jao
                                className={`w-4 h-4 rounded-full ${currentIndex === idx ? "bg-blue-600" : "bg-gray-400"
                                    }`}
                            ></button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
