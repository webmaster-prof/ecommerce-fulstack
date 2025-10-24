import Image from "next/image";
import "./Category.scss";

const Category = ({ item }) => {
  return (
    <div className="category">
      <div className="category__picture">
        <Image
          className="category__image"
          src={item.img}
          alt="category-image"
          fill
        />
        <div className="category__content">
          <h2>{item.title}</h2>
          <button>SHOP NOW</button>
        </div>
      </div>
    </div>
  );
};

export default Category;
