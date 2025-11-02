import Products from "@/components/Products/Products";
import "./productlist.scss";
import Header from "@/components/Header/Header";
import MiniHeader from "@/components/MiniHeader/MiniHeader";
import Footer from "@/components/Footer/Footer";

const ProductList = () => {
  return (
    <>
      <Header />
      <MiniHeader />
      <section className="productlist">
        <div className="productlist__inner">
          <h1 className="productlist__title">Dresses</h1>
          <div className="productlist__filters">
            <div className="productlist__filters-left">
              <h2 className="productlist__filters-title">Filter Products</h2>
              <select className="productlist__filters-select" name="" id="">
                <option value="color">Color</option>
                <option value="white">White</option>
                <option value="black">Black</option>
                <option value="red">Red</option>
                <option value="blue">Blue</option>
                <option value="yellow">Yellow</option>
                <option value="green">Green</option>
              </select>
              <select className="productlist__filters-select" name="" id="">
                <option value="size">Size</option>
                <option value="xs">XS</option>
                <option value="s">S</option>
                <option value="m">M</option>
                <option value="l">L</option>
                <option value="xl">XL</option>
              </select>
            </div>
            <div className="productlist__filters-right">
              <h2 className="productlist__filters-title">Sort Products</h2>
              <select className="productlist__filters-select" name="" id="">
                <option value="prc">Price(asc)</option>
                <option value="desks">Price(desc)</option>
              </select>
            </div>
          </div>
          <Products />
        </div>
      </section>
      <Footer />
    </>
  );
};

export default ProductList;
