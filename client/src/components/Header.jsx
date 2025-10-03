import React from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link, useNavigate } from "react-router-dom"
import { logout } from "../redux/reducer/authSlice"

const Header = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { isAuthenticated, user } = useSelector((state) => state.auth)

  const handleLogout = () => {
    dispatch(logout())
    navigate("/login")
  }

  return (
    <header className="bg-gray-800 text-white p-4 flex justify-between items-center mb-4">
      {/* Left Side - Logo / Home */}
      <div>
        <Link to="/" className="text-xl font-bold hover:text-blue-300">
          Home
        </Link>
      </div>

      {/* Right Side - Auth buttons */}
      <nav className="space-x-4">
        {isAuthenticated ? (
          <>
            <span className="font-medium">Hi, {user?.name || "User"}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="bg-blue-500 px-3 py-1 rounded hover:bg-blue-600"
          >
            Login
          </Link>
        )}
      </nav>
    </header>
  )
}

export default Header
