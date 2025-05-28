import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import App from "./App"
import { NotificationProvider } from "./contexts/NotificationContext"
import { AuthProvider } from "./contexts/AuthContext"
import { CartProvider } from "./contexts/CartContext"
import { WishlistProvider } from "./contexts/WishlistContext"
import { SearchProvider } from "./contexts/SearchContext" // добавьте этот импорт
import { LanguageProvider } from "./contexts/LanguageContext" // добавьте этот импорт

const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <NotificationProvider>
          <AuthProvider>
            <CartProvider>
              <WishlistProvider>
                <SearchProvider>
                  <App />
                </SearchProvider>
              </WishlistProvider>
            </CartProvider>
          </AuthProvider>
        </NotificationProvider>
      </LanguageProvider>
    </BrowserRouter>
  </React.StrictMode>
)