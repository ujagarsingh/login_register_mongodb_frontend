import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useMemo,
} from "react"

/* ---------------- Types ---------------- */

export interface User {
  id?: string
  name?: string
  email?: string
  [key: string]: any
  // add more fields as needed
}

interface UserContextType {
  user: User | null
  setUser: React.Dispatch<React.SetStateAction<User | null>>
}

/* ---------------- Context ---------------- */

const UserContext = createContext<UserContextType | undefined>(undefined)

/* ---------------- Provider ---------------- */

interface UserProviderProps {
  children: ReactNode
}

export const UserProvider = ({ children }: UserProviderProps) => {
  const [user, setUser] = useState<User | null>(null)

  const value = useMemo(() => ({
    user, setUser
  }), [user])

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}

/* ---------------- Hook ---------------- */

export const useUser = (): UserContextType => {
  const context = useContext(UserContext)

  if (!context) {
    throw new Error("useUser must be used within a UserProvider")
  }

  return context
}
