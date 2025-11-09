import { IoIosSearch } from "react-icons/io";
import { MdOutlineShoppingCart } from "react-icons/md";
import "./Header.scss";

const Header = () => {
  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__left">
          <span>EN</span>
          <div className="header__serch">
            <input type="text" />
            <IoIosSearch className="header__serch-icon" />
          </div>
        </div>
        <div className="header__title">SHOP</div>
        <div className="header__links">
          <div className="header__links-linck">Register</div>
          <div className="header__links-linck">Sign in</div>
          <div className="header__links-cart">
            <span>4</span>
            <MdOutlineShoppingCart className="header__links-icon" />
          </div>
        </div>
      </div>
      <div className="header__serch-mobile">
        <input type="text" placeholder="Search" />
        <IoIosSearch className="header__serch-mobileicon" />
      </div>
    </header>
  );
};

export default Header;
