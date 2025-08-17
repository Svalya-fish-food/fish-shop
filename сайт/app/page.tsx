
'use client'
import { useEffect, useMemo, useState } from "react";
import Header from "@/components/Header";
import { supabase } from "@/lib/supabaseClient";
import { Product } from "@/types";
import { motion } from "framer-motion";
import { useCart } from "@/lib/store";

export default function Page() {
  const [products, setProducts] = useState<Product[]>([])
  const [search, setSearch] = useState('')
  const [tag, setTag] = useState('')
  const { add, count } = useCart()

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase.from('products').select('*').order('name')
      if (!error && data) setProducts(data as any)
    })()
  }, [])

  const tags = useMemo(() => Array.from(new Set(products.flatMap(p=>p.tags||[]))), [products])
  const filtered = useMemo(() => products.filter(p => {
    const text = (p.name + ' ' + p.species + ' ' + p.description).toLowerCase()
    const okText = text.includes(search.toLowerCase())
    const okTag = tag ? (p.tags||[]).includes(tag) : true
    return okText && okTag
  }), [products, search, tag])

  return (
    <div>
      <Header cartCount={count} />
      <main className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex gap-2 mb-4">
          <input className="input w-56" placeholder="Пошук..." value={search} onChange={e=>setSearch(e.target.value)} />
          <select className="input w-40" value={tag} onChange={e=>setTag(e.target.value)}>
            <option value="">Усі теги</option>
            {tags.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(p => (
            <motion.div key={p.id} initial={{opacity:0, y:8}} animate={{opacity:1, y:0}}>
              <div className="card">
                <div className="aspect-video overflow-hidden rounded-xl mb-3">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 className="text-lg font-semibold">{p.name}</h3>
                    <p className="text-xs text-gray-500 italic">{p.species}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold">₴{p.price}</div>
                    <div className="text-xs text-gray-500">В наявності: {p.stock}</div>
                  </div>
                </div>
                <p className="text-sm mb-3 line-clamp-3">{p.description}</p>
                <div className="flex gap-2 mb-3 flex-wrap">
                  {(p.tags||[]).map(t => <span key={t} className="badge">{t}</span>)}
                </div>
                <button className="btn w-full" onClick={()=>add(p.id)}>Додати до кошика</button>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  )
}
