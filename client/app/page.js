import Categories from "@/components/Categories/Categories";
import Hero from "@/components/Hero/Hero";
import NewsLetter from "@/components/NewsLetter/NewsLetter";
import Products from "@/components/Products/Products";

export default function Home() {
  return (
    <main className="main">
      <Hero />
      <Categories />
      <Products />
      <NewsLetter />
    </main>
  );
}
