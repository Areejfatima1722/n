"use client";
import { useState } from "react";

type PageType = "home" | "classes" | "trainers" | "plans" | "contact";

export default function Page(){
  const [page,setPage]=useState<PageType>("home");

  const img: Record<PageType,string>={
    home:"https://images.unsplash.com/photo-1506126613408-eca07ce68773",
    classes:"https://images.unsplash.com/photo-1552196563-55cd4e45efb3",
    trainers:"https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    plans:"https://images.unsplash.com/photo-1554284126-aa88f22d8b74",
    contact:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4"
  };

  return(
    <div className="min-h-screen flex flex-col bg-green-100">
      <nav className="flex justify-between p-4 bg-green-600 text-white">
        <h1>Yoga</h1>
        <div className="flex gap-6">
          {(["home","classes","trainers","plans","contact"] as PageType[]).map(p=>(
            <button key={p} onClick={()=>setPage(p)}>{p}</button>
          ))}
        </div>
      </nav>

      <div className="flex-1 p-6">
        <img src={img[page]} className="rounded"/>
      </div>

      <footer className="text-center p-4 bg-green-600 text-white mt-auto">© 2026</footer>
    </div>
  );
}