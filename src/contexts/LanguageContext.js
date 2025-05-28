import { createContext, useContext, useState, useEffect } from "react"

const translations = {
  ru: {
    search: "Поиск товаров...",
    cart: "Корзина",
    login: "Войти",
    register: "Зарегистрироваться",
    profile: "Профиль",
    orders: "Мои заказы",
    logout: "Выйти",

    electronics: "Электроника",
    fashion: "Одежда",
    home: "Дом и Сад",
    beauty: "Красота",
    sports: "Спорт",
    toys: "Игрушки и Дети",
    grocery: "Продукты",

    addToCart: "В корзину",
    addToWishlist: "В избранное",
    viewAll: "Смотреть все",
    checkout: "Оформить заказ",

    popularProducts: "Популярные товары",
    newArrivals: "Новинки",
    flashDeals: "Горящие предложения",

    emptyCart: "Ваша корзина пуста",
    continueShopping: "Продолжить покупки",
    clearCart: "Очистить корзину",
    subtotal: "Подытог",
    shipping: "Доставка",
    tax: "Налог",
    total: "Итого",

    orderProcessing: "Обрабатываем ваш заказ",
    orderComplete: "Заказ оформлен!",
    thankYou: "Спасибо за ваш заказ. Мы отправили подтверждение на вашу электронную почту.",
    redirect: "Вы будете перенаправлены на главную страницу через несколько секунд...",
    backToHome: "Вернуться на главную",
  },
  uz: {
    search: "Mahsulotlarni qidirish...",
    cart: "Savat",
    login: "Kirish",
    register: "Ro'yxatdan o'tish",
    profile: "Profil",
    orders: "Buyurtmalarim",
    logout: "Chiqish",

    electronics: "Elektronika",
    fashion: "Kiyim-kechak",
    home: "Uy va Bog'",
    beauty: "Go'zallik",
    sports: "Sport",
    toys: "O'yinchoqlar va Bolalar",
    grocery: "Oziq-ovqat",

    addToCart: "Savatga qo'shish",
    addToWishlist: "Sevimlilarga qo'shish",
    viewAll: "Hammasini ko'rish",
    checkout: "Buyurtma berish",

    popularProducts: "Mashhur mahsulotlar",
    newArrivals: "Yangi kelganlar",
    flashDeals: "Qizg'in takliflar",

    emptyCart: "Savatingiz bo'sh",
    continueShopping: "Xarid qilishni davom ettirish",
    clearCart: "Savatni tozalash",
    subtotal: "Oraliq jami",
    shipping: "Yetkazib berish",
    tax: "Soliq",
    total: "Jami",

    orderProcessing: "Buyurtmangiz qayta ishlanmoqda",
    orderComplete: "Buyurtma rasmiylashtirildi!",
    thankYou: "Buyurtmangiz uchun rahmat. Biz elektron pochtangizga tasdiqlash xabarini yubordik.",
    redirect: "Bir necha soniyadan so'ng bosh sahifaga yo'naltirilasiz...",
    backToHome: "Bosh sahifaga qaytish",
  },
}

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("ru")
  const [translations, setTranslations] = useState({})

  useEffect(() => {
    const savedLanguage = localStorage.getItem("uzumLanguage")
    if (savedLanguage) {
      setLanguage(savedLanguage)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("uzumLanguage", language)
    setTranslations(translations[language] || {})
  }, [language])

  const changeLanguage = (lang) => {
    if (translations[lang]) {
      setLanguage(lang)
    }
  }

  const t = (key) => {
    return translations[key] || key
  }

  return (
    <LanguageContext.Provider
      value={{
        language,
        changeLanguage,
        t,
        availableLanguages: Object.keys(translations),
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage должен использоваться внутри LanguageProvider")
  }
  return context
}
