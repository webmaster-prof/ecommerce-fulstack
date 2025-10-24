import "./Footer.scss";
import { FaFacebookSquare } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { FaPinterest } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdLocalPhone } from "react-icons/md";
import { MdOutlineLocalPostOffice } from "react-icons/md";
import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__info">
          <h2 className="footer__info-title">Dimon</h2>
          <p>
            {" "}
            Lorem ipsum dolor sit amet consectetur adipisicing elit. At natus
            nemo iusto amet, enim voluptatibus eveniet in iure sed alias?
            Sapiente quo, voluptate quod necessitatibus aliquam numquam.
            Voluptatem consequuntur ipsam consequatur.
          </p>
          <ul className="footer__social">
            <a href="">
              <li className="footer__social-item blue">
                <FaFacebookSquare className="footer__social-icon" />
              </li>
            </a>
            <a href="">
              <li className="footer__social-item pink">
                <FaInstagram className="footer__social-icon" />
              </li>
            </a>
            <a href="">
              <li className="footer__social-item blues">
                <FaTwitter className="footer__social-icon" />
              </li>
            </a>
            <a href="">
              <li className="footer__social-item red">
                <FaPinterest className="footer__social-icon" />
              </li>
            </a>
          </ul>
        </div>
        <div className="footer__links">
          <div className="footer__links-lists">
            <ul className="footer__links-list">
              <h2 className="footer__links-title">Useful Links</h2>
              <Link href="#">
                <li>Home</li>
              </Link>
              <Link href="#">
                <li>Man Fashion</li>
              </Link>
              <Link href="#">
                <li>Accessories</li>
              </Link>
              <Link href="#">
                <li>Order Tracking</li>
              </Link>
              <Link href="#">
                <li>Wishist</li>
              </Link>
            </ul>
            <ul className="footer__links-list">
              <Link href="#">
                <li>Cart</li>
              </Link>
              <Link href="#">
                <li>Woman Fashion</li>
              </Link>
              <Link href="#">
                <li>My Account</li>
              </Link>
              <Link href="#">
                <li>Wishist</li>
              </Link>
              <Link href="#">
                <li>Terms</li>
              </Link>
            </ul>
          </div>
        </div>
        <div className="footer__contact">
          <div className="footer__contact-info">
            <h2 className="footer__contact-title">Contact</h2>
            <div className="footer__contact-details">
              <FaLocationDot className="ooter__contact-icon" />
              <p>622 Dixie Path, South Tobinchester 98336</p>
            </div>
            <div className="footer__contact-details">
              <MdLocalPhone className="footer__contact-icon" />
              <p>+1 234 56 78</p>
            </div>
            <div className="footer__contact-details">
              <MdOutlineLocalPostOffice className="footer__contact-icon" />
              <p>dimon@com</p>
            </div>
            <img
              src="https://i.ibb.co/Qfvn4z6/payment.png"
              alt="payment-image"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
