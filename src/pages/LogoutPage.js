import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import { useNotification } from "../contexts/NotificationContext"

function LogoutPage() {
  const { logout } = useAuth()
  const { addNotification } = useNotification()
  const navigate = useNavigate()

  useEffect(() => {
    logout()

    addNotification({
      type: "success",
      title: "Выход выполнен успешно",
      message: "Вы вышли из своего аккаунта",
    })

    setTimeout(() => {
      navigate("/")
    }, 1000)
  }, [logout, addNotification, navigate])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center p-8 max-w-md mx-auto bg-white rounded-lg shadow-md">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-16 w-16 text-emerald-600 mx-auto mb-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
          />
        </svg>
        <h1 className="text-2xl font-bold mb-4">Выход из аккаунта</h1>
        <p className="text-gray-600 mb-6">
          Вы успешно вышли из своего аккаунта. Перенаправление на главную страницу...
        </p>
        <div className="flex justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
        </div>
      </div>
    </div>
  )
}

export default LogoutPage
