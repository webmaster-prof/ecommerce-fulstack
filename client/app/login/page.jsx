import Link from "next/link";
import "./login.scss";

const Login = () => {
  return (
    <div className="login">
      <div className="login__inner">
        <form className="login__form" action="">
          <h1>Sign In</h1>
          <div className="login__form-block">
            <input type="text" placeholder="User Name" />
            <input type="password" placeholder="Password" />
          </div>
          <button type="button">LOGIN</button>
          <Link href="/">DO NOT YOU REMEMBER THE PASSWORD?</Link>
          <Link href="/">CREATE A NEW ACCOUNT</Link>
        </form>
      </div>
    </div>
  );
};

export default Login;
