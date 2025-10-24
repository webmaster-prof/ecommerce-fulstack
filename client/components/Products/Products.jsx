import { popularProducts } from "@/data";
import "./Products.scss";
import Product from "../Product/Product";

const Products = () => {
  return (
    <section className="products">
      <div className="products__items">
        {popularProducts.map((item) => (
          <Product key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default Products;
