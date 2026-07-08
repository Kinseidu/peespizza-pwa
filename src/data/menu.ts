export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: string
  image?: string
  popular?: boolean
}

export const categories = [
  { id: "all", name: "All" },
  { id: "pizza", name: "Pizzas" },
  { id: "sides", name: "Sides" },
  { id: "drinks", name: "Drinks" },
  { id: "deals", name: "Deals" },
] as const

export const menuItems: MenuItem[] = [
  {
    id: "pepperoni",
    name: "Pepperoni Pizza",
    description: "Classic pepperoni with mozzarella cheese on our signature sauce",
    price: 45,
    category: "pizza",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop",
    popular: true,
  },
  {
    id: "margherita",
    name: "Margherita Pizza",
    description: "Fresh mozzarella, tomatoes, and basil on a crispy crust",
    price: 40,
    category: "pizza",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&h=400&fit=crop",
    popular: true,
  },
  {
    id: "chicken-tikka",
    name: "Chicken Tikka Pizza",
    description: "Spiced chicken tikka with onions, peppers, and mozzarella",
    price: 55,
    category: "pizza",
    image: "https://images.unsplash.com/photo-1552539618-7eec9b4d3888?w=600&h=400&fit=crop",
    popular: true,
  },
  {
    id: "veggie",
    name: "Veggie Supreme Pizza",
    description: "Loaded with fresh peppers, onions, mushrooms, olives, and tomatoes",
    price: 42,
    category: "pizza",
    image: "https://images.unsplash.com/photo-1544982503-9f984c14501a?w=600&h=400&fit=crop",
  },
  {
    id: "hawaiian",
    name: "Hawaiian Pizza",
    description: "Ham and pineapple with mozzarella cheese",
    price: 45,
    category: "pizza",
    image: "https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=600&h=400&fit=crop",
  },
  {
    id: "meat-lovers",
    name: "Meat Lovers Pizza",
    description: "Pepperoni, sausage, beef, and bacon piled high",
    price: 60,
    category: "pizza",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&h=400&fit=crop",
  },
  {
    id: "loaded-fries",
    name: "Loaded Fries",
    description: "Crispy fries topped with cheese, sauce, and your choice of meat",
    price: 30,
    category: "sides",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&h=400&fit=crop",
    popular: true,
  },
  {
    id: "chicken-wings",
    name: "Chicken Wings (6 pcs)",
    description: "Crispy chicken wings tossed in your choice of sauce",
    price: 35,
    category: "sides",
    image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=600&h=400&fit=crop",
  },
  {
    id: "garlic-bread",
    name: "Garlic Bread",
    description: "Toasted bread with garlic butter and herbs",
    price: 20,
    category: "sides",
    image: "https://images.unsplash.com/photo-1619535860434-ba1d8fa125b6?w=600&h=400&fit=crop",
  },
  {
    id: "coleslaw",
    name: "Coleslaw",
    description: "Fresh creamy coleslaw made daily",
    price: 15,
    category: "sides",
    image: "https://images.unsplash.com/photo-1625938145744-e2c0cd9e7e91?w=600&h=400&fit=crop",
  },
  {
    id: "soda",
    name: "Soft Drink (Can)",
    description: "Coca-Cola, Fanta, Sprite, or Club soda",
    price: 8,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&h=400&fit=crop",
  },
  {
    id: "water",
    name: "Bottled Water",
    description: "Pure drinking water 500ml",
    price: 5,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1564419322896-2aa8f1c60435?w=600&h=400&fit=crop",
  },
  {
    id: "deal-1",
    name: "Pizza + Fries Combo",
    description: "Any medium pizza + loaded fries + 2 soft drinks",
    price: 65,
    category: "deals",
    image: "https://images.unsplash.com/photo-1561758033-7e924f619b47?w=600&h=400&fit=crop",
    popular: true,
  },
  {
    id: "deal-2",
    name: "Family Deal",
    description: "2 large pizzas + large loaded fries + 4 drinks",
    price: 110,
    category: "deals",
    image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=600&h=400&fit=crop",
    popular: true,
  },
  {
    id: "deal-3",
    name: "Student Meal",
    description: "1 personal pizza + fries + drink",
    price: 35,
    category: "deals",
    image: "https://images.unsplash.com/photo-1506354666786-959d6d497f1a?w=600&h=400&fit=crop",
  },
]
