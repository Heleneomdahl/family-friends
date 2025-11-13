import Link from "next/link";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
import CategoryList from "./components/CategoryList";

import { Suspense } from "react";
export default async function Home({ searchParams }) {
  return (
    <Suspense>
      <Header />
      <div className="scroll-snap-x-mandatory col-[full] flex gap-4 overflow-x-auto px-[max(1rem,calc(50%-var(--content-width)/2))] pt-4 pb-4 pl-0">
        <ul className="flex snap-x gap-4 overflow-x-auto p-4">
          <CategoryList />
        </ul>
      </div>

      <ProductlistContainer searchParams={searchParams} />

      <Footer />
    </Suspense>
  );
}

async function ProductlistContainer({ searchParams }) {
  const { category } = await searchParams;

  return (
    <div className="mt-5 grid grid-cols-2 gap-4">
      <ProductList category={category} />
    </div>
  );
}
