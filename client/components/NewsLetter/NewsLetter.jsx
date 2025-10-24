import "./NewsLetter.scss";
import { IoMdSend } from "react-icons/io";

const NewsLetter = () => {
  return (
    <section className="newsletter">
      <h1 className="newsletter__title">Newsletter</h1>
      <p className="newsletter__desc">
        Get timely updates from your favorite products
      </p>
      <div className="newsletter__form">
        <input type="email" placeholder="Your Email" />
        <div className="newsletter__form-iconblock">
          <IoMdSend className="newsletter__form-icon" />
        </div>
      </div>
    </section>
  );
};

export default NewsLetter;
