import axios from 'axios'
import { useRouter } from 'next/router'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

const Verified = () => {
  const router = useRouter()
  const { token } = router.query;

  const [status, setStatus] = useState("Verifying your email...")

  useEffect(() => {
    if (!token || typeof token !== 'string') return

    const verifyEmail = async () => {
      try {
        const res = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/auth/verify`,
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        const { data } = res || {}

        if (data?.success) {
          toast.success(data.message)
          setStatus("Email verified successfully 🎉")

          setTimeout(() => {
            router.push('/login')
          }, 1000)
        } else {
          setStatus("Verification failed")
          toast.error(data.message)
        }
      } catch (err: any) {
        setStatus("Verification failed. Please try again.")
        toast.error(
          err?.response?.data?.message || "Invalid or expired token"
        )
      }
    }

    verifyEmail()
  }, [token, router])

  return (
    <div>
      <h4 className="mb-4">Email Verification</h4>
      <p>{status}</p>
    </div>
  )
}

export default Verified
