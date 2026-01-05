import { useUser } from "@/context/userContext"
import { useRouter } from "next/router"
import { ReactNode, useEffect } from "react"
import Navbar from "../common/Navbar"

export default function MainLayout({ children }: { children: ReactNode }) {
  const { push } = useRouter()
  const { user } = useUser()
  useEffect(() => {
    if (!user) {
      push('/login')
    }
  }, [user])
  return (
    <div>
      <Navbar />
      <main className="p-4">
        {children}
      </main>
    </div>
  )
}
