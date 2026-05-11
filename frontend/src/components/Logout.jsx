import toast from "react-hot-toast"
import { useAuth } from "../context/AuthProvider"


function Logout() {
    const [authUser, setAuthUser] = useAuth()

    const handlerLogout = (req, res) => {
        try {
            setAuthUser({
                ...authUser,
                user: null
            })
            localStorage.removeItem("Users")
            toast.success("User Logout Successfull")
            setTimeout(() => {
                window.location.href = '/'
            }, 1000);

        } catch (error) {
            console.log(error);
            toast.error("Failed Login")
            setTimeout(() => {

            }, 1000);
        }
    }
    return (
        <div>
            <button
                onClick={handlerLogout}
                className="px-4 py-2 bg-amber-400 rounded-sm hover:bg-orange-300">
                Logout
            </button>
        </div>
    )
}

export default Logout