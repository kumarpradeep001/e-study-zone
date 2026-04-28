import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import { lazy,Suspense } from 'react'
import Skills from './pages/trainer/Skills'
import UploadContent from './pages/trainer/UploadContent'
import HandshakeRequest from './pages/trainer/HandshakeRequest'
import ChangePassword from './pages/trainer/ChangePassword'
import Profile from './pages/trainer/Profile'
import AdminDashboard from './pages/admin/AdminDashboard'
import Trainerhome from './pages/trainer/Trainerhome'
const Register=lazy(()=>import ('./pages/public/Register'))
const Login =lazy(()=>import('./pages/public/Login'))
const TrainerDasbord=lazy(()=>import ('./pages/trainer/TrainerDasbord'));
const UserDasbord=lazy(()=>import('./pages/user/UserDasbord'))
const AdminDasbord=lazy(()=>import('./pages/admin/AdminDashboard'))
const App = () => {
  return (
    <>
    <BrowserRouter >
    <Suspense fallback={<div>...Loading</div>}>
    <Routes>

      {/* login and register */}

      <Route path="/" element={<Login/>}></Route>
      <Route path="/register" element={<Register/>}></Route>

       {/* trainer dashboard */}
      <Route path="/TrainerDasbord" element={<TrainerDasbord/>}>
      
      <Route index element={<Trainerhome/>}></Route>
      <Route path='Skills' element={<Skills/>}></Route>
      <Route path='Profile' element={<Profile/>}></Route>
      <Route path='UploadContent' element={<UploadContent/>}></Route>
      <Route path='HandshakeRequest' element={<HandshakeRequest/>}></Route>
      <Route path='ChangePassword' element={<ChangePassword/>}></Route>
      </Route>

       {/* learner dashboard */}
      <Route path="/LearnerDasbord" element={<UserDasbord/>}>
      <Route path='Skills' element={<Skills/>}></Route>
      <Route path='Profile' element={<Profile/>}></Route>
      <Route path='UploadContent' element={<UploadContent/>}></Route>
      <Route path='HandshakeRequest' element={<HandshakeRequest/>}></Route>
      <Route path='ChangePassword' element={<ChangePassword/>}></Route>
      </Route>
      {/* Admin dashboard */}
      <Route path='/admindashboard' element={<AdminDashboard/>}></Route>
    </Routes>
    </Suspense>
    </BrowserRouter>
    </>
  )
}

export default App