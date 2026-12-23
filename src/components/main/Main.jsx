import "./Main.css"
import img from "../../assets/images/avatar.svg"

const Main = () => {
  return (
    <>
      <main className="Main">
        <div className="main_div">
          <h2 className="titulo_main">I'm passionate about Web Development</h2>
          <p className="text_main">
            I am a proactive individual, passionate about teamwork and eager to learn and apply the latest technologies to build innovative solutions.
          </p>
          <div className="buttons_container">
            <button className="btn-login">Login</button>
            <button className="btn-cv">curriculum vitae</button>
          </div>
        </div>

        <div className="div_img">
          <img src={img} alt="imagen_main" />
        </div>
      </main>
    </>
  )
}

export default Main