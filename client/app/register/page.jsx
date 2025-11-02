import "./register.scss";

const Register = () => {
  return (
    <div className="register">
      <div className="register__inner">
        <form className="register__form" action="">
          <h1>Create An Account</h1>
          <div className="register__form-body">
            <div className="register__form-block">
              <input type="text" placeholder="Name" />
              <input type="text" placeholder="Username" />
              <input type="password" placeholder="Password" />
            </div>
            <div className="register__form-block">
              <input type="text" placeholder="Last Name" />
              <input type="email" placeholder="Email" />
              <input type="password" placeholder="Confirm Password" />
            </div>
          </div>
          <p>
            By creating on account i consent to the processing of my personal
            data in accordance with the <br /> <span>PRIVACY POLICY</span>
          </p>
          <button type="button">CREATE</button>
        </form>
      </div>
    </div>
  );
};

export default Register;
