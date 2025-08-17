
'use client'
import { useEffect, useMemo, useState } from 'react'

const CART_KEY = 'fish_cart_v1'

export function useCart() {
  const [cart, setCart] = useState<Record<string, number>>({})
  useEffect(() => {
    try { const raw = localStorage.getItem(CART_KEY); if (raw) setCart(JSON.parse(raw)) } catch {}
  }, [])
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart])

  const items = useMemo(() => Object.entries(cart), [cart])
  const count = useMemo(() => items.reduce((s, [, q]) => s + q, 0), [items])
  const add = (id: string) => setCart(c => ({...c, [id]: (c[id]||0)+1 }))
  const inc = (id: string) => add(id)
  const dec = (id: string) => setCart(c => { const n={...c}; const v=(n[id]||0)-1; if(v<=0) delete n[id]; else n[id]=v; return n })
  const remove = (id: string) => setCart(c => { const n={...c}; delete n[id]; return n })
  const clear = () => setCart({})
  const total = (products: {id:string, price:number}[]) => items.reduce((s,[id,q]) => {
    const p = products.find(x=>x.id===id)
    return s + (p ? p.price*q : 0)
  },0)

  return { cart, items, count, add, inc, dec, remove, clear, total }
}
