import { categories } from "@/data";
import "./Categories.scss";
import Category from "../Category/Category";

const Categories = () => {
  return (
    <section className="categories">
      <div className="categories__items">
        {categories.map((item) => (
          <Category key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default Categories;
