import Image from "next/image";
import "./Product.scss";
import { MdOutlineShoppingCart } from "react-icons/md";
import { IoMdSearch } from "react-icons/io";
import { GrFavorite } from "react-icons/gr";

const Product = ({ item }) => {
  return (
    <div className="product">
      <div className="product__picture">
        <Image src={item.img} alt="product-image" />
      </div>
      <div className="product__circle"></div>
      <div className="product__icons">
        <MdOutlineShoppingCart className="product__icon" />
        <IoMdSearch className="product__icon" />
        <GrFavorite className="product__icon" />
      </div>
    </div>
  );
};

export default Product;
