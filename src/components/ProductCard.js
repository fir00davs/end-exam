import { useState } from "react"
import { Link } from "react-router-dom"
import { useCart } from "../contexts/CartContext"
import { useWishlist } from "../contexts/WishlistContext"
import { useNotification } from "../contexts/NotificationContext"
import { useLanguage } from "../contexts/LanguageContext"

function ProductCard({
  id,
  name,
  price,
  originalPrice,
  image,
  rating,
  discount,
  isNew,
  description,
  specifications,
  features,
  stock,
  brand,
}) {
  const { addItem } = useCart()
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlist()
  const { addNotification } = useNotification()
  const { t } = useLanguage()
  const [isFavorite, setIsFavorite] = useState(isInWishlist && isInWishlist(id))
  const [showDetails, setShowDetails] = useState(false)

  const handleAddToCart = () => {
    addItem({
      id,
      name,
      price,
      image,
    })

    addNotification({
      type: "success",
      title: "Товар добавлен в корзину",
      message: name,
    })
  }

  const handleToggleWishlist = () => {
    if (isFavorite) {
      if (removeFromWishlist) {
        removeFromWishlist(id)
        addNotification({
          type: "info",
          title: "Товар удален из избранного",
          message: name,
        })
      }
    } else {
      if (addToWishlist) {
        addToWishlist({
          id,
          name,
          price,
          image,
        })
        addNotification({
          type: "success",
          title: "Товар добавлен в избранное",
          message: name,
        })
      }
    }
    setIsFavorite(!isFavorite)
  }

  const calculatedOriginalPrice = originalPrice || (discount ? price / (1 - discount / 100) : null)

  return (
    <div className="border rounded-lg overflow-hidden group h-full flex flex-col bg-white">
      <div className="relative">
        <Link to={`/product/${id}`}>
          <div className="aspect-square overflow-hidden w-150 h-150">
            <img
              src={image || "https://kzmprp0glcj3if77yxqp.lite.vusercontent.net/placeholder.svg?height=500&width=1200"}
              alt={name}
              className="w-full h-full object-cover transition-transform group-hover:scale-105"
            />
          </div>
        </Link>

        <button
          className="absolute top-2 right-2 h-8 w-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center border-2 border-solid"
          onClick={handleToggleWishlist}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`h-4 w-4 ${isFavorite ? "fill-red-500 text-red-500" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>

        {discount && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">-{discount}%</span>
        )}

        {isNew && (
          <span className="absolute top-2 left-2 bg-emerald-600 text-red-500 text-xxs px-2 py-1 rounded">New</span>
        )}

        {brand && (
          <span className="absolute bottom-2 left-2 bg-gray-800/70 text-white text-xs px-2 py-1 rounded">{brand}</span>
        )}
      </div>

      <div className="p-4 flex-grow">
        <Link to={`/product/${id}`} className="hover:text-emerald-600">
          <h3 className="font-medium line-clamp-2 mb-1">{name}</h3>
        </Link>

        <div className="flex items-center mb-2">
          <div className="flex items-center text-amber-500 mr-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-3.5 w-3.5 fill-amber-500"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
          <span className="text-sm text-gray-600">{rating}</span>

          {stock !== undefined && (
            <span className="ml-auto text-xs text-gray-500">
              {stock > 0 ? (
                stock < 5 ? (
                  <span className="text-orange-500">Осталось {stock} шт.</span>
                ) : (
                  "В наличии"
                )
              ) : (
                <span className="text-red-500">Нет в наличии</span>
              )}
            </span>
          )}
        </div>

        {description && <p className="text-sm text-gray-600 mb-2 line-clamp-2">{description}</p>}

        <div className="flex items-center mb-2">
          <span className="font-bold text-lg">{price.toLocaleString("ru-RU")} сум</span>
          {calculatedOriginalPrice && (
            <span className="text-sm text-gray-500 line-through ml-2">
              {Math.round(calculatedOriginalPrice).toLocaleString("ru-RU")} сум
            </span>
          )}
        </div>

        {(specifications || features) && (
          <button
            className="text-xs text-emerald-600 hover:underline mb-2  "
            onClick={() => setShowDetails(!showDetails)}
          >
            {showDetails ? "Скрыть детали" : "Показать детали"}
          </button>
        )}

        {showDetails && (
          <div className="text-xs text-gray-600 mt-2 mb-3 border-t pt-2">
            {specifications && Object.keys(specifications).length > 0 && (
              <div className="mb-2">
                <p className="font-medium mb-1">Характеристики:</p>
                <ul className="space-y-1">
                  {Object.entries(specifications)
                    .slice(0, 3)
                    .map(([key, value]) => (
                      <li key={key}>
                        {key}: {value}
                      </li>
                    ))}
                </ul>
              </div>
            )}

            {features && features.length > 0 && (
              <div>
                <p className="font-medium mb-1">Особенности:</p>
                <ul className="space-y-1">
                  {features.slice(0, 2).map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-emerald-500 mr-1">✓</span> {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <Link to={`/product/${id}`} className="text-emerald-600 hover:underline block mt-2">
              Подробнее →
            </Link>
          </div>
        )}
      </div>

      <div className="p-4 pt-0">
        <button
          className="w-full btn-primary px-4 py-2 rounded-md flex items-center justify-center border-2 border-solid bg-green-200 hover:bg-green-300"
          onClick={handleAddToCart}
          disabled={stock !== undefined && stock <= 0}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          {stock !== undefined && stock <= 0 ? "Нет в наличии" : t("В корзину")}
        </button>
      </div>
    </div>
  )
}

export default ProductCard