import Header from "@/components/Header/Header";
import "./cart.scss";
import MiniHeader from "@/components/MiniHeader/MiniHeader";
import Footer from "@/components/Footer/Footer";
import { FaMinus, FaPlus } from "react-icons/fa6";

const Cart = () => {
  return (
    <>
      <Header />
      <MiniHeader />
      <div className="cart">
        <div className="cart__inner">
          <h1 className="cart__title">YOUR BAG</h1>
          <div className="cart__top">
            <button className="cart__top-button top__button--white">
              CONTINUE SHOPPING
            </button>
            <div className="cart__top-details">
              <div>Shopping Bag(2)</div>
              <div>Your Wishist(0)</div>
            </div>
            <button className="cart__top-button top__button--black">
              CHECKOUT NOW
            </button>
          </div>
          <div className="cart__content">
            <div className="cart__content-row">
              <div className="cart__content-image">
                <img
                  src="https://hips.hearstapps.com/vader-prod.s3.amazonaws.com/1614188818-TD1MTHU_SHOE_ANGLE_GLOBAL_MENS_TREE_DASHERS_THUNDER_b01b1013-cd8d-48e7-bed9-52db26515dc4.png?crop=1xw:1.00xh;center,top&resize=480%3A%2A"
                  alt="product-image"
                />
              </div>
              <div className="cart__content-info">
                <div className="cart__content-block">
                  <b>Product:</b> <span>JESSIE THUNDER SHOES</span>
                </div>
                <div className="cart__content-block">
                  <b>ID:</b> <span>111222333555</span>
                </div>
                <div className="cart__content-cyrcle"></div>
                <div className="cart__content-block">
                  <b>Size:</b> <span>37.5</span>
                </div>
              </div>
              <div className="cart__content-count">
                <div className="cart__content-countdetails">
                  <FaPlus className="cart__content-icon" />
                  <span>2</span>
                  <FaMinus className="cart__content-icon" />
                </div>
                <div className="cart__content-number">$ 30</div>
              </div>
            </div>
            <div className="cart__content-row">
              <div className="cart__content-image">
                <img
                  src="https://i.pinimg.com/originals/2d/af/f8/2daff8e0823e51dd752704a47d5b795c.png"
                  alt="product-image"
                />
              </div>
              <div className="cart__content-info">
                <div className="cart__content-block">
                  <b>Product:</b> <span>JESSIE THUNDER SHOES</span>
                </div>
                <div className="cart__content-block">
                  <b>ID:</b> <span>111222333555</span>
                </div>
                <div className="cart__content-cyrcle"></div>
                <div className="cart__content-block">
                  <b>Size:</b> <span>37.5</span>
                </div>
              </div>
              <div className="cart__content-count">
                <div className="cart__content-countdetails">
                  <FaPlus className="cart__content-icon" />
                  <span>2</span>
                  <FaMinus className="cart__content-icon" />
                </div>
                <div className="cart__content-number">$ 30</div>
              </div>
            </div>
          </div>
          <div className="cart__summary">
            <h2>ORDER SUMMARY</h2>
            <div className="cart__summary-info">
              <div className="cart__summary-block">
                <span>Subtotal</span>
                <span>$ 80</span>
              </div>
              <div className="cart__summary-block">
                <span>Estimated Shipping</span>
                <span>$ 5.90</span>
              </div>
              <div className="cart__summary-block">
                <span>Shipping Discount</span>
                <span>$ -5.90</span>
              </div>
              <div className="cart__summary-total">
                <span>Total</span>
                <span>$ 80</span>
              </div>
              <button>CHECKOUT NOW</button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Cart;
