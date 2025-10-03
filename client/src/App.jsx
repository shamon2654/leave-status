import React from "react"
import { Toaster } from "react-hot-toast"
import { Route, Routes } from "react-router-dom"
import Login from "./pages/auth/Login"
import Register from "./pages/auth/Register"
import LeaveDetailsPage from "./pages/LeaveDetailsPage"
import LeavelistPage from "./pages/LeavelistPage"
import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { getUser, logout } from "./redux/reducer/authSlice"

const App = () => {
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(getUser())
    // dispatch(logout())
  }, [dispatch])
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/leaves/:leaveId" element={<LeaveDetailsPage />} />
        <Route path="/" element={<LeavelistPage />} />
      </Routes>
      <Toaster position="top-center" reverseOrder={false} />
    </>
  )
}

export default App
