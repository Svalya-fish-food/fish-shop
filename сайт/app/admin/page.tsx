
'use client'
import Header from "@/components/Header";
import { supabase } from "@/lib/supabaseClient";
import { useEffect, useState } from "react";
import { Product } from "@/types";

const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'admin123'

export default function AdminPage() {
  const [authed, setAuthed] = useState(false)
  const [pass, setPass] = useState('')
  const [products, setProducts] = useState<Product[]>([])
  const [editing, setEditing] = useState<Product|null>(null)

  useEffect(() => { if(authed) refresh() }, [authed])
  async function refresh() {
    const { data } = await supabase.from('products').select('*').order('name')
    setProducts((data||[]) as any)
  }

  async function save(prod: Product) {
    if (!prod.id) prod.id = crypto.randomUUID()
    const exists = products.some(p => p.id === prod.id)
    const { error } = exists
      ? await supabase.from('products').update(prod).eq('id', prod.id)
      : await supabase.from('products').insert(prod as any)
    if (!error) { setEditing(null); refresh() }
  }

  async function del(id: string) {
    const { error } = await supabase.from('products').delete().eq('id', id)
    if (!error) refresh()
  }

  if (!authed) {
    return (
      <div>
        <Header cartCount={0} />
        <main className="max-w-md mx-auto px-4 py-6 card">
          <h2 className="text-lg font-semibold mb-3">Вхід до адмін-панелі</h2>
          <input className="input" type="password" placeholder="Пароль адміністратора" value={pass} onChange={e=>setPass(e.target.value)} />
          <button className="btn w-full mt-2" onClick={()=>setAuthed(pass===ADMIN_PASSWORD)}>Увійти</button>
          <p className="text-xs text-gray-500 mt-2">За замовчуванням пароль: <b>admin123</b> (змініть у .env)</p>
        </main>
      </div>
    )
  }

  return (
    <div>
      <Header cartCount={0} />
      <main className="max-w-6xl mx-auto px-4 py-6 grid lg:grid-cols-3 gap-4">
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold">Товари</h2>
            <button className="btn" onClick={()=>setEditing({ id: crypto.randomUUID(), name:'', price:0, stock:0, species:'', description:'', image:'', tags: [] })}>Новий товар</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {products.map(p => (
              <div key={p.id} className="card">
                <div className="flex gap-3">
                  <img src={p.image} className="w-24 h-24 object-cover rounded-xl" />
                  <div className="flex-1">
                    <div className="font-semibold">{p.name}</div>
                    <div className="text-xs text-gray-500">{p.species}</div>
                    <div className="text-sm mt-1">₴{p.price} · в наявності: {p.stock}</div>
                    <div className="flex gap-2 mt-2 flex-wrap">
                      {(p.tags||[]).map(t => <span key={t} className="badge">{t}</span>)}
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex gap-2">
                  <button className="btn" onClick={()=>setEditing(p)}>Редагувати</button>
                  <button className="btn" onClick={()=>del(p.id)}>Видалити</button>
                </div>
              </div>
            ))}
          </div>
        </div>
        {editing && <Edit product={editing} onClose={()=>setEditing(null)} onSave={save} />}
      </main>
    </div>
  )
}

function Edit({ product, onClose, onSave }: { product: Product, onClose: ()=>void, onSave: (p: Product)=>void }) {
  const [p, setP] = useState<Product>(product)
  const [tagsText, setTagsText] = useState((product.tags||[]).join(', '))
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-3">{product ? 'Редагувати товар' : 'Новий товар'}</h3>
      <div className="grid grid-cols-1 gap-2">
        <input className="input" placeholder="Назва" value={p.name} onChange={e=>setP({...p, name:e.target.value})} />
        <input className="input" placeholder="Вид/лат. назва" value={p.species} onChange={e=>setP({...p, species:e.target.value})} />
        <input className="input" type="number" placeholder="Ціна" value={p.price} onChange={e=>setP({...p, price:Number(e.target.value)})} />
        <input className="input" type="number" placeholder="На складі" value={p.stock} onChange={e=>setP({...p, stock:Number(e.target.value)})} />
        <input className="input" placeholder="URL зображення" value={p.image} onChange={e=>setP({...p, image:e.target.value})} />
        <textarea className="input" rows={6} placeholder="Опис" value={p.description} onChange={e=>setP({...p, description:e.target.value})} />
        <input className="input" placeholder="Теги (через кому)" value={tagsText} onChange={e=>setTagsText(e.target.value)} />
      </div>
      <div className="flex justify-end gap-2 mt-3">
        <button className="btn" onClick={onClose}>Скасувати</button>
        <button className="btn" onClick={()=>onSave({ ...p, tags: tagsText.split(',').map(t=>t.trim()).filter(Boolean) })}>Зберегти</button>
      </div>
    </div>
  )
}
