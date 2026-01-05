import { ReactNode } from "react"

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="w-100" style={{ maxWidth: "420px" }}>
        <div className="bg-white p-4 rounded shadow">
          {children}
        </div>
      </div>
    </div>
  )
}
