import Link from "next/link";
import Fav from "@/app/components/Fav";
import Header from "@/app/components/Header";
import Image from "next/image";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { Suspense } from "react";

export default async function detalje({ params }) {
  const { id } = await params;
  const response = await fetch(`https://dummyjson.com/products/${id}`);
  const product = await response.json();

  return (
    <Suspense fallback={<div>Loading product...</div>}>
      <Header />

      {/* HERO SECTION */}
      <div className="relative mt-4 mb-6">
        <Image
          src={product.images[0]}
          alt={product.title}
          width={800}
          height={400}
          priority
          className="w-full rounded-2xl object-cover"
        />

        {/* Tilbage-knap */}
        <Link
          href="/"
          className="absolute top-3 left-3 flex items-center justify-center rounded-full bg-white/80 p-2 backdrop-blur-sm transition hover:bg-white"
        >
          <MdKeyboardArrowLeft size={25} />
        </Link>

        {/* Favorit-knap */}
        <button
          type="button"
          className="absolute top-3 right-3 flex items-center justify-center rounded-full bg-white/80 p-2 backdrop-blur-sm transition hover:bg-white"
        >
          <Fav size={25} />
        </button>
      </div>

      {/* PRODUKTINFO */}
      <div className="px-4 pb-12">
        <h1 className="mb-6 text-3xl font-semibold">{product.title}</h1>
        <div className="mb-6 grid grid-cols-4 gap-4">
          <div className="rounded-full bg-[#ACD7FF] p-3 text-center">
            <p className="text-sm text-gray-500">Kategori</p>
            <p className="font-medium capitalize">{product.category}</p>
          </div>
          <div className="rounded-full bg-[#EDA8B3] p-3 text-center">
            <p className="text-sm text-gray-500">Pris</p>
            <p className="font-medium">{product.price} €</p>
          </div>
          <div className="rounded-full bg-[#C5E59C] p-3 text-center">
            <p className="text-sm text-gray-500">Rating</p>
            <p className="font-medium">{product.rating}</p>
          </div>
          <div className="rounded-full bg-[#F1E689] p-3 text-center">
            <p className="text-sm text-gray-500">Brand</p>
            <p className="font-medium">{product.brand || "Ukendt"}</p>
          </div>
        </div>
        <p className="mb-4 text-gray-600">{product.description}</p>
        <div className="mt-6 flex justify-center">
          <button className="w-full max-w-lg rounded-full bg-[#EDA8B3] py-4 text-center text-white shadow-md">
            Buy this product
          </button>
        </div>
      </div>
    </Suspense>
  );
}
