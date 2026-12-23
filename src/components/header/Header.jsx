import Main from "../main/Main"
import "./Header.css"

const Header = () => {
  return (
    <>
    <header className="Header">
        <h1 className="titulo_header">Portafolio - Web</h1>

        <ul className="header_ul">
            <li>Home</li>
            <li>Skills</li>
            <li>Proyects</li>
            <li>Contact</li>
        </ul>
    </header>

    <Main/>
    </>

  )
}

export default Header