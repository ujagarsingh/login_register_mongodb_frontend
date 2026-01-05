import AuthLayout from '@/components/layout/AuthLayout'
import React from 'react'
import ChangePassword from './_includes/ChangePassword'

const index = () => {
  return (
    <AuthLayout>
      <h3>Change Password</h3>
      <ChangePassword />
    </AuthLayout>
  )
}

export default index
