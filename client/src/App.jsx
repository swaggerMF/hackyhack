import { useEffect, useState } from "react";
import { API, authHeader } from "./api";

export default function App(){
  const [items,setItems]=useState([]);
  const [title,setTitle]=useState("");

  async function load(){
    const r = await fetch(`${API}/api/items`, { headers: { ...authHeader() }});
    if(r.ok) setItems(await r.json());
  }
  async function add(e){
    e.preventDefault();
    await fetch(`${API}/api/items`, {
      method:"POST",
      headers:{ "Content-Type":"application/json", ...authHeader() },
      body: JSON.stringify({ title })
    });
    setTitle(""); load();
  }

  useEffect(()=>{ load(); },[]);
  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Items</h1>
      <form onSubmit={add} className="flex gap-2 mb-4">
        <input className="border p-2 flex-1" value={title} onChange={e=>setTitle(e.target.value)} placeholder="New item..." />
        <button className="px-4 py-2 bg-black text-white rounded">Add</button>
      </form>
      <ul className="space-y-2">
        {items.map(i=>(
          <li key={i._id} className="border p-3 rounded">{i.title}</li>
        ))}
      </ul>
      {/* Adaugă o mică pagină de Login separat când vrei */}
    </div>
  );
}
