import AuthLayout from '@/components/layout/AuthLayout'
import React from 'react'
import VerifyOtpForm from './_includes/VerifyOTP'

const index = () => {
  return (
    <AuthLayout>
      <h3>Verify OTP</h3>
      <VerifyOtpForm />
    </AuthLayout>
  )
}

export default index
