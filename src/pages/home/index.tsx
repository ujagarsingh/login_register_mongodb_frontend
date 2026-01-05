import UserDetails from '@/pages/home/_includes/UserDetails'
import MainLayout from '@/components/layout/MainLayout'
import React from 'react'

const home = () => {
  /* for every user show his imformation and uploade/edit pick */
  return (
    <MainLayout>
      <div className="d-flex justify-content-center min-vh-100 bg-light">
        <div
          className="w-100"
          style={{ maxWidth: "820px" }}>
          <UserDetails />
        </div>
      </div>
    </MainLayout>
  )
}

export default home
