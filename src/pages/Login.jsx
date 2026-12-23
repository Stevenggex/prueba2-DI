import "./Login.css"
import img_login from "../assets/images/Login.jpg"

const Login = () => {
  return (
    <div className="general">
      <div className="img_login">
        <img src={img_login} alt="imagen_login" />
      </div>

      <div className="form_container">
        <h2>Welcome</h2>

        <form>
          <div className="input_group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="Email" />
          </div>

          <div className="input_group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" placeholder="Password" />
          </div>

          <a href="#" className="forgot_password">Forgot your password</a>
          
          <div className="button_group">
            <button type="submit" className="btn_login">Login</button>
            <button type="button" className="btn_register">Register</button>
          </div>

        </form>

      </div>
    </div>
  )
}

export default Login
