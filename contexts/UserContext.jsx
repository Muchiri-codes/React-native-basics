import { createContext, useState, useEffect } from "react"
import { supabase } from "../utils/supabase"

export const UserContext = createContext()

export function UserProvider({ children }) {
  const [user, setUser] = useState(null)

  // Automatically check for an existing session on app load
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
    })

    // Listen for changes to auth state (login, logout, token refresh)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  async function login(email, password) {
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      if (error) throw error
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message)
      } else {
        console.log(String(error))
      }
    }
  }

  async function register(email, password) {
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
      })
      if (error) throw error
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message)
      } else {
        console.log(String(error))
      }
    }
  }

  async function logout() {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message)
      } else {
        console.log(String(error))
      }
    }
  }

  return (
    <UserContext.Provider value={{ 
      user, login, logout, register,
    }}>
      {children}
    </UserContext.Provider>
  )
}