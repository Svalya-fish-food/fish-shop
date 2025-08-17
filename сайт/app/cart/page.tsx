
'use client'
import Header from "@/components/Header";
import { useCart } from "@/lib/store";
import { supabase } from "@/lib/supabaseClient";
import { useEffect, useMemo, useState } from "react";
import { Product } from "@/types";

export default function CartPage() {
  const { items, inc, dec, remove, clear, count, total } = useCart()
  const [products, setProducts] = useState<Product[]>([])
  const [form, setForm] = useState({ customer:'', email:'', phone:'', address:'', comment:'' })

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('products').select('*')
      setProducts((data||[]) as any)
    })()
  }, [])

  const t = total(products)

  async function checkout() {
    const order = {
      id: `ORD-${Date.now()}`,
      items: items.map(([id, qty]) => {
        const p = products.find(x => x.id===id)!
        return { id, name: p?.name || 'Товар', price: p?.price || 0, qty }
      }),
      total: t,
      customer: form.customer, email: form.email, phone: form.phone, address: form.address, comment: form.comment,
      status: 'new' as const
    }
    const { error } = await supabase.from('orders').insert({ ...order })
    if (!error) { alert('Замовлення прийнято!'); clear(); }
  }

  return (
    <div>
      <Header cartCount={count} />
      <main className="max-w-6xl mx-auto px-4 py-6 grid md:grid-cols-3 gap-4">
        <div className="card md:col-span-2">
          <h2 className="text-lg font-semibold mb-3">Кошик</h2>
          {items.length===0 ? <p>Порожньо.</p> : (
            <div className="space-y-3">
              {items.map(([id, qty]) => {
                const p = products.find(x=>x.id===id)
                if(!p) return null
                return (
                  <div key={id} className="flex items-center gap-3 border rounded-xl p-3">
                    <img src={p.image} className="w-20 h-16 object-cover rounded-lg" />
                    <div className="flex-1">
                      <div className="font-medium">{p.name}</div>
                      <div className="text-xs text-gray-500">{p.species}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="btn" onClick={()=>dec(id)}>-</button>
                      <div className="px-3">{qty}</div>
                      <button className="btn" onClick={()=>inc(id)}>+</button>
                    </div>
                    <div className="w-24 text-right">₴{(p.price||0)*qty}</div>
                    <button className="btn" onClick={()=>remove(id)}>x</button>
                  </div>
                )
              })}
              <div className="flex justify-end text-lg font-semibold">Разом: ₴{t}</div>
            </div>
          )}
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold mb-3">Оформлення замовлення</h2>
          <div className="space-y-2">
            <input className="input" placeholder="Ім'я та прізвище" value={form.customer} onChange={e=>setForm({...form, customer:e.target.value})} />
            <input className="input" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
            <input className="input" placeholder="Телефон" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} />
            <input className="input" placeholder="Адреса доставки" value={form.address} onChange={e=>setForm({...form, address:e.target.value})} />
            <textarea className="input" placeholder="Коментар" rows={3} value={form.comment} onChange={e=>setForm({...form, comment:e.target.value})} />
            <button className="btn w-full" onClick={checkout} disabled={items.length===0}>Підтвердити замовлення</button>
            <p className="text-xs text-gray-500">* Оплата для демо не підключена.</p>
          </div>
        </div>
      </main>
    </div>
  )
}
