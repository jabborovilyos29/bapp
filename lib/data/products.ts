import type { Product } from "@/lib/types";

export const products: Product[] = [
  // Фрукты и овощи
  { id: "apple", name: "Яблоки Гала", categoryId: "fruits", price: 12.5, unit: "кг", emoji: "🍎", description: "Сочные сладкие яблоки сорта Гала. Идеальны для перекуса и выпечки.", popular: true },
  { id: "banana", name: "Бананы", categoryId: "fruits", price: 14.9, unit: "кг", emoji: "🍌", description: "Спелые бананы, богатые калием. Заряд энергии на весь день." },
  { id: "tomato", name: "Помидоры", categoryId: "fruits", price: 9.8, unit: "кг", emoji: "🍅", description: "Свежие грунтовые помидоры. Отлично подходят для салатов.", popular: true },
  { id: "cucumber", name: "Огурцы", categoryId: "fruits", price: 8.5, unit: "кг", emoji: "🥒", description: "Хрустящие свежие огурцы прямо с грядки." },
  { id: "carrot", name: "Морковь", categoryId: "fruits", price: 5.2, unit: "кг", emoji: "🥕", description: "Сладкая морковь, источник витамина А." },
  { id: "grapes", name: "Виноград", categoryId: "fruits", price: 18.0, unit: "кг", emoji: "🍇", description: "Сладкий виноград без косточек." },
  { id: "potato", name: "Картофель", categoryId: "fruits", price: 4.5, unit: "кг", emoji: "🥔", description: "Молодой картофель для жарки и варки." },

  // Молочные продукты
  { id: "milk", name: "Молоко 3,2%", categoryId: "dairy", price: 7.5, unit: "л", emoji: "🥛", description: "Пастеризованное цельное молоко жирностью 3,2%.", popular: true },
  { id: "cheese", name: "Сыр Гауда", categoryId: "dairy", price: 45.0, unit: "кг", emoji: "🧀", description: "Полутвёрдый сыр Гауда с насыщенным сливочным вкусом." },
  { id: "butter", name: "Масло сливочное", categoryId: "dairy", price: 16.0, unit: "пачка", emoji: "🧈", description: "Натуральное сливочное масло 82,5%." },
  { id: "yogurt", name: "Йогурт натуральный", categoryId: "dairy", price: 6.0, unit: "шт", emoji: "🥣", description: "Натуральный йогурт без добавок, 350 г." },
  { id: "eggs", name: "Яйца куриные", categoryId: "dairy", price: 13.5, unit: "10 шт", emoji: "🥚", description: "Отборные куриные яйца категории С0.", popular: true },

  // Хлеб и выпечка
  { id: "bread", name: "Хлеб белый", categoryId: "bakery", price: 4.0, unit: "шт", emoji: "🍞", description: "Свежий белый хлеб, выпечен сегодня утром.", popular: true },
  { id: "baguette", name: "Багет французский", categoryId: "bakery", price: 6.5, unit: "шт", emoji: "🥖", description: "Хрустящий французский багет с золотистой корочкой." },
  { id: "croissant", name: "Круассан", categoryId: "bakery", price: 5.0, unit: "шт", emoji: "🥐", description: "Слоёный масляный круассан." },
  { id: "bagel", name: "Бейгл", categoryId: "bakery", price: 4.5, unit: "шт", emoji: "🥯", description: "Плотный бейгл с хрустящей корочкой." },

  // Мясо и рыба
  { id: "beef", name: "Говядина", categoryId: "meat", price: 65.0, unit: "кг", emoji: "🥩", description: "Свежая охлаждённая говядина, вырезка." },
  { id: "chicken", name: "Куриное филе", categoryId: "meat", price: 32.0, unit: "кг", emoji: "🍗", description: "Охлаждённое куриное филе без кожи.", popular: true },
  { id: "fish", name: "Лосось", categoryId: "meat", price: 89.0, unit: "кг", emoji: "🐟", description: "Свежий лосось, богатый Омега-3." },
  { id: "shrimp", name: "Креветки", categoryId: "meat", price: 75.0, unit: "кг", emoji: "🦐", description: "Замороженные очищенные креветки." },

  // Напитки
  { id: "water", name: "Вода питьевая", categoryId: "drinks", price: 3.5, unit: "1,5 л", emoji: "💧", description: "Чистая негазированная питьевая вода." },
  { id: "juice", name: "Сок апельсиновый", categoryId: "drinks", price: 11.0, unit: "1 л", emoji: "🧃", description: "Натуральный апельсиновый сок без сахара.", popular: true },
  { id: "tea", name: "Чай чёрный", categoryId: "drinks", price: 15.0, unit: "уп", emoji: "🍵", description: "Чёрный листовой чай, 100 пакетиков." },
  { id: "coffee", name: "Кофе молотый", categoryId: "drinks", price: 35.0, unit: "250 г", emoji: "☕", description: "Молотый кофе средней обжарки." },
  { id: "cola", name: "Газировка Cola", categoryId: "drinks", price: 6.5, unit: "1 л", emoji: "🥤", description: "Освежающий газированный напиток." },

  // Бакалея
  { id: "rice", name: "Рис длиннозёрный", categoryId: "grocery", price: 9.0, unit: "кг", emoji: "🍚", description: "Длиннозёрный пропаренный рис." },
  { id: "pasta", name: "Макароны", categoryId: "grocery", price: 7.0, unit: "уп", emoji: "🍝", description: "Макароны из твёрдых сортов пшеницы, 500 г.", popular: true },
  { id: "oil", name: "Масло подсолнечное", categoryId: "grocery", price: 12.0, unit: "1 л", emoji: "🫒", description: "Рафинированное подсолнечное масло." },
  { id: "sugar", name: "Сахар-песок", categoryId: "grocery", price: 6.0, unit: "кг", emoji: "🧂", description: "Белый сахар-песок высшего сорта." },
  { id: "flour", name: "Мука пшеничная", categoryId: "grocery", price: 5.5, unit: "кг", emoji: "🌾", description: "Пшеничная мука высшего сорта." },

  // Снеки и сладости
  { id: "chocolate", name: "Шоколад молочный", categoryId: "sweets", price: 8.5, unit: "шт", emoji: "🍫", description: "Молочный шоколад с фундуком, 90 г.", popular: true },
  { id: "cookies", name: "Печенье овсяное", categoryId: "sweets", price: 7.0, unit: "уп", emoji: "🍪", description: "Овсяное печенье с изюмом." },
  { id: "chips", name: "Чипсы", categoryId: "sweets", price: 6.0, unit: "уп", emoji: "🥔", description: "Картофельные чипсы со вкусом сметаны и зелени." },
  { id: "candy", name: "Конфеты шоколадные", categoryId: "sweets", price: 22.0, unit: "кг", emoji: "🍬", description: "Ассорти шоколадных конфет." },
  { id: "icecream", name: "Мороженое пломбир", categoryId: "sweets", price: 9.5, unit: "шт", emoji: "🍦", description: "Классический пломбир в вафельном стаканчике." },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter((p) => p.categoryId === categoryId);
}

export function getPopularProducts(): Product[] {
  return products.filter((p) => p.popular);
}
