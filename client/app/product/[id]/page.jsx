import NewsLetter from "@/components/NewsLetter/NewsLetter";
import { FaMinus } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa6";
import "./product.scss";
import Header from "@/components/Header/Header";
import MiniHeader from "@/components/MiniHeader/MiniHeader";
import Footer from "@/components/Footer/Footer";

const Product = () => {
  return (
    <>
      <Header />
      <MiniHeader />
      <div className="product">
        <div className="product__inner">
          <div className="product__left">
            <img src="https://i.ibb.co/S6qMxwr/jean.jpg" alt="product-image" />
          </div>
          <div className="product__right">
            <h1 className="product__right-title">Denim Jumpsuit</h1>
            <p className="product__right-text">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga id
              sed a repudiandae, nihil cumque unde assumenda eos. Placeat
              obcaecati id pariatur voluptatem iure quos? Aperiam, ratione.
              Facere repellendus nostrum, doloremque mollitia totam impedit
              dicta eveniet ducimus sunt eligendi repudiandae!
            </p>
            <div className="product__right-price">
              $<span> 20</span>
            </div>
            <div className="product__right-choice">
              <div className="product__right-colors">
                <h3>Color</h3>
                <div className="product__right-color product--black"></div>
                <div className="product__right-color product--blue"></div>
                <div className="product__right-color product--gray"></div>
              </div>
              <div className="product__right-sizes">
                <h3>Size</h3>
                <select className="product__right-select" name="" id="">
                  <option value="xs">XS</option>
                  <option value="s">S</option>
                  <option value="m">M</option>
                  <option value="l">L</option>
                  <option value="xl">XL</option>
                </select>
              </div>
            </div>
            <div className="product__right-count">
              <div>
                <FaMinus className="product__right-icon" />
                <span>1</span>
                <FaPlus className="product__right-icon" />
              </div>
              <button>ADD TO CART</button>
            </div>
          </div>
        </div>
        <NewsLetter />
      </div>
      <Footer />
    </>
  );
};

export default Product;
