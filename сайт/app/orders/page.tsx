
'use client'
import Header from "@/components/Header";
import { supabase } from "@/lib/supabaseClient";
import { useEffect, useState } from "react";
import { Order } from "@/types";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('orders').select('*').order('created_at', { ascending: false })
      setOrders((data||[]) as any)
    })()
  }, [])
  return (
    <div>
      <Header cartCount={0} />
      <main className="max-w-6xl mx-auto px-4 py-6 space-y-3">
        <h2 className="text-lg font-semibold">Замовлення</h2>
        {orders.length===0 ? <p>Поки що немає.</p> : orders.map(o => (
          <div key={o.id} className="card">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-semibold">{o.id}</div>
                <div className="text-xs text-gray-500">{new Date(o.created_at).toLocaleString()}</div>
                <div className="text-sm mt-1">
                  {o.items.map(it => (
                    <div key={it.id} className="flex justify-between gap-4 text-sm">
                      <span>{it.name} × {it.qty}</span>
                      <span>₴{it.price*it.qty}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-2 font-semibold">Разом: ₴{o.total}</div>
              </div>
              <div className="text-sm">
                <div><b>Статус:</b> {o.status}</div>
              </div>
            </div>
          </div>
        ))}
      </main>
    </div>
  )
}
