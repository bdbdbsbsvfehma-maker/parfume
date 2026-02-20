import scss from "./Login.module.scss";

const Login = () => {
  return (
    <div>
      <div id={scss.log}>
        <div className="container">
          <div className={scss.log2}>
            <div className={scss.user_inp}>
              <div className={scss.text}>
                <h1>LOG IN AS A SELLER</h1>
              </div>
              <div className={scss.input}>
                <div className={scss.us}>
                  <h2>USERNAME</h2>
                  <input type="text" />
                </div>
                <div className={scss.wod}>
                  <h2>PASSWORD</h2>
                  <input type="text" />
                </div>
                <button>LOG IN AS A SELLER</button>
              </div>
            </div>
            <div className={scss.text}>
              <h3>
                Not a seller? <br /> <br />
                <span>Log In as a User and start shopping!</span>
              </h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
