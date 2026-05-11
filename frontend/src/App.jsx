import Homee from './home/Homee.jsx';
import { Routes, Route, Navigate } from 'react-router-dom'
import Courses from './Courses/Courses.jsx';
import Signup from './components/Signup.jsx';
import Login from './components/Login.jsx';
import ContectUs from './components/ContectUs.jsx';
import { useAuth } from './context/AuthProvider.jsx';
import { Toaster } from 'react-hot-toast'
import NotFound from './components/NotFound.jsx'
const App = () => {

  const [AuthUser, setAuthUser] = useAuth()
  console.log(AuthUser, "auth user info");

  return (
    <>
      <div>
        <Routes>
          <Route path='/' element={<Homee />} />
          <Route path='/course' element={AuthUser ? <Courses /> : <Navigate to='/signup'></Navigate>} />
          <Route path='/Signup' element={<Signup />} />
          <Route path='/login' element={<Login />} />
          <Route path='/contect' element={<ContectUs />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
        <Toaster />
      </div>
    </>
  )
}

export default App