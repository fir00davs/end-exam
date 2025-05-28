import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import Header from "../components/Header"
import Footer from "../components/Footer"
import { useCart } from "../contexts/CartContext"

function CheckoutPage() {
  const [isProcessing, setIsProcessing] = useState(true)
  const [isCompleted, setIsCompleted] = useState(false)
  const navigate = useNavigate()
  const { clearCart } = useCart()

  useEffect(() => {
    const processingTimer = setTimeout(() => {
      setIsProcessing(false)
      setIsCompleted(true)

      clearCart()

      const redirectTimer = setTimeout(() => {
        navigate("/")
      }, 3000)

      return () => clearTimeout(redirectTimer)
    }, 2000)

    return () => clearTimeout(processingTimer)
  }, [navigate, clearCart])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 flex items-center justify-center">
        <div className="text-center p-8 max-w-md mx-auto">
          {isProcessing ? (
            <>
              <svg
                className="animate-spin h-16 w-16 text-emerald-600 mx-auto mb-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              <h1 className="text-2xl font-bold mb-4">Обрабатываем ваш заказ</h1>
              <p className="text-gray-600 mb-4">Пожалуйста, подождите, пока мы обрабатываем ваш заказ...</p>
            </>
          ) : (
            <>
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
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h1 className="text-2xl font-bold mb-4">Заказ оформлен!</h1>
              <p className="text-gray-600 mb-6">
                Спасибо за ваш заказ. Мы отправили подтверждение на вашу электронную почту.
              </p>
              <p className="text-gray-500 mb-8">
                Вы будете перенаправлены на главную страницу через несколько секунд...
              </p>
              <button
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md"
                onClick={() => navigate("/")}
              >
                Вернуться на главную
              </button>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default CheckoutPage
