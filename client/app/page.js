import Categories from "@/components/Categories/Categories";
import Header from "@/components/Header/Header";
import Hero from "@/components/Hero/Hero";
import MiniHeader from "@/components/MiniHeader/MiniHeader";
import Products from "@/components/Products/Products";

export default function Home() {
  return (
    <>
      <MiniHeader />
      <Header />
      <main className="main">
        <Hero />
        <Categories />
        <Products />
      </main>
    </>
  );
}
