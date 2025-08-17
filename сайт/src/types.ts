
export type Product = {
  id: string
  name: string
  price: number
  stock: number
  species: string
  description: string
  image: string
  tags: string[]
}

export type OrderItem = { id: string, name: string, price: number, qty: number }
export type Order = {
  id: string
  created_at: string
  items: OrderItem[]
  total: number
  customer: string
  email: string
  phone: string
  address: string
  comment: string
  status: 'new'|'processing'|'paid'|'shipped'|'done'|'canceled'
}
