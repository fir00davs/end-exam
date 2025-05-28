import { createContext, useContext, useState, useEffect } from "react"
import { useNotification } from "./NotificationContext"

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const { addNotification } = useNotification()

  useEffect(() => {
    const savedUser = localStorage.getItem("uzumUser")
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (error) {
        console.error("Не удалось проанализировать пользователя из localStorage:", error)
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email, password) => {
    setIsLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const usersJson = localStorage.getItem("uzumUsers") || "[]"
      const users = JSON.parse(usersJson)

      const foundUser = users.find((u) => u.email === email && u.password === password)

      if (foundUser) {
        const loggedInUser = {
          id: foundUser.id,
          name: foundUser.name,
          email: foundUser.email,
        }

        setUser(loggedInUser)
        localStorage.setItem("uzumUser", JSON.stringify(loggedInUser))

        addNotification({
          type: "success",
          title: "Вход выполнен успешно",
          message: `Добро пожаловать, ${foundUser.name}!`,
        })

        return true
      }

      return false
    } catch (error) {
      console.error("Ошибка входа:", error)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (name, email, password) => {
    setIsLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const usersJson = localStorage.getItem("uzumUsers") || "[]"
      const users = JSON.parse(usersJson)

      if (users.some((u) => u.email === email)) {
        return false
      }

      const newUser = {
        id: `user_${Date.now()}`,
        name,
        email,
        password,
      }

      users.push(newUser)
      localStorage.setItem("uzumUsers", JSON.stringify(users))

      const loggedInUser = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
      }

      setUser(loggedInUser)
      localStorage.setItem("uzumUser", JSON.stringify(loggedInUser))

      addNotification({
        type: "success",
        title: "Регистрация успешна",
        message: "Ваш аккаунт успешно создан!",
      })

      return true
    } catch (error) {
      console.error("Ошибка регистрации:", error)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const logout = (callback) => {
    setUser(null)

    localStorage.removeItem("uzumUser")

    addNotification({
      type: "success",
      title: "Выход выполнен успешно",
      message: "Вы вышли из своего аккаунта",
    })

    if (typeof callback === "function") {
      callback()
    }
  }

  return <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth необходимо использовать внутри AuthProvider")
  }
  return context
}
