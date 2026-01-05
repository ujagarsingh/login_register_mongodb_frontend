import { useUser } from '@/context/userContext'
import axios from 'axios'
import Link from 'next/link'
import { useRouter } from 'next/router'
import React from 'react'
import { toast } from 'react-toastify'

const Navbar = () => {

  const { setUser } = useUser();
  const router = useRouter()
  const token = localStorage.getItem('accessToken');

  const logoutHandler = async () => {
    if (!token) {
      toast.error("Session expired. Please login again.")
      router.push("/login")
      return
    }

    try {
      const { data } = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/logout`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      if (data?.success) {
        toast.success(data.message || "Logged out successfully")

        // ✅ Clear auth state
        setUser(null)
        localStorage.clear()

        router.replace("/login") // better than push for logout
      } else {
        toast.error(data?.message || "Logout failed")
      }
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong"

      toast.error(message)
    }
  }

  return (
    <nav className="navbar navbar-expand-lg bg-dark" data-bs-theme="dark">
      <div className="container-fluid">
        <Link className="navbar-brand" href="#">Node auth APP</Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarColor02"
          aria-controls="navbarColor02"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarColor02">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link active" href="#">
                Home <span className="visually-hidden">(current)</span>
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" href="#">Features</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" href="#">Pricing</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" href="#">About</Link>
            </li>
          </ul>


          <button
            onClick={logoutHandler}
            className="btn btn-danger my-2 my-sm-0"
            type="button"
          >
            Logout
          </button>

        </div>
      </div>
    </nav>

  )
}

export default Navbar
