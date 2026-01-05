import { useUser } from '@/context/userContext'
import React from 'react'

const UserDetails = () => {
  const { user } = useUser()

  if (!user || !user.email) {
    return <p className="mt-3">Loading user details...</p>
  }

  return (
    <div className="card mb-3 mt-3 shadow">
      <h3 className="card-header">Welcome back [{user.name}]</h3>

      <div className="card-body">
        <h6 className="card-subtitle mb-2 text-muted">
          {user.email}
        </h6>
      </div>

      {/* Image Placeholder */}
      <svg xmlns="http://www.w3.org/2000/svg" className="d-block user-select-none" width="100%" height="200" aria-label="Placeholder: Image cap" focusable="false" role="img" preserveAspectRatio="xMidYMid slice" viewBox="0 0 318 180" style={{ fontSize: "1.125rem", textAnchor: "middle" }} > <rect width="100%" height="100%" fill="#868e96" /> <text x="50%" y="50%" fill="#dee2e6" dy=".3em"> User Image </text> </svg>

      <ul className="list-group list-group-flush">
        <li className="list-group-item">
          <strong>User ID:</strong> {user._id}
        </li>

        <li className="list-group-item">
          <strong>Email Verified:</strong>{' '}
          {user.isVerified ? '✅ Yes' : '❌ No'}
        </li>

        <li className="list-group-item">
          <strong>Logged In:</strong>{' '}
          {user.isLoggedIn ? '🟢 Active' : '🔴 Inactive'}
        </li>

        <li className="list-group-item">
          <strong>Account Created:</strong>{' '}
          {new Date(user.createdAt).toLocaleString()}
        </li>

        <li className="list-group-item">
          <strong>Last Updated:</strong>{' '}
          {new Date(user.updatedAt).toLocaleString()}
        </li>
      </ul>

      <div className="card-footer text-muted">
        Status: {user.isVerified ? 'Verified User' : 'Not Verified'}
      </div>
    </div>
  )
}

export default UserDetails
