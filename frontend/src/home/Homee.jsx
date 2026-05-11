
import Nav from '../components/Nav.jsx'
import Banner from '../components/Banner.jsx'
import Freebook from '../components/Freebook.jsx'
import { Footer } from '../components/Footer.jsx'




const Home = () => {
    return (
        <>
            < div className="min-h-screen font-sans m-2 " >
                <main className="relative pt-20 pb-10">
                    {/* page content */}
                </main>
                <Nav />
                <Banner />
                <Freebook />
                <Footer />
            </div >
        </>
    )
}

export default Home






