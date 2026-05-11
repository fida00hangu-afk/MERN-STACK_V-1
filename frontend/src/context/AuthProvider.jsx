import { createContext, useContext, useState } from 'react'


export const AuthContext = createContext()


const AuthProvider = ({ children }) => {

    const intialUser = localStorage.getItem("Users")
    const [authUser, setAuthUser] = useState(
        intialUser ? JSON.parse(intialUser) : undefined
    )

    return (
        <AuthContext.Provider value={[authUser, setAuthUser]}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)

export default AuthProvider