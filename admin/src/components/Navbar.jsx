import React, { useContext } from "react"
import { assets } from "../assets/assets"
import { AdminContext } from "../context/AdminContext"
import { DoctorContext } from "../context/DoctorContext"
import { useNavigate } from "react-router-dom"

const Navbar = () => {

    const { atoken, setAToken } = useContext(AdminContext)
    const { dToken, setDToken } = useContext(DoctorContext)

    const navigate = useNavigate()

    const logout = () => {

        if (atoken) {
            setAToken("")
            localStorage.removeItem("atoken")
            navigate("/")
        }

        if (dToken) {
            setDToken("")
            localStorage.removeItem("dToken")
            navigate("/")
        }
    }

    return (
        <div className="flex justify-between items-center px-4 sm:px-10 py-3 border-b border-gray-200 bg-white">

            <div className="flex items-center text-xs gap-2">

                <img
                    className="w-36 sm:w-40 cursor-pointer"
                    src={assets.admin_logo}
                    alt=""
                />

                <p className="border px-2.5 py-0.5 rounded-full border-gray-500 text-gray-600">
                    {atoken ? "Admin" : "Doctor"}
                </p>

            </div>

            <button
                onClick={logout}
                className="bg-primary text-white text-sm px-10 py-2 rounded-full cursor-pointer"
            >
                Logout
            </button>

        </div>
    )
}

export default Navbar