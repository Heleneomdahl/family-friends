import PetList from "./components/PetList";
import Link from "next/link";

export default function Home() {
  return (
    <Link href="/detalje">
      <section className="mt-20 flex h-13"></section>
      <section className="justify-items grid grid-cols-2 place-items-center gap-4">
        <PetList />
      </section>
      <nav className="h-20fixed right-0 bottom-0 left-0"></nav>
    </Link>
  );
}
