import "./Skills.css"
import img_div from "../../assets/images/skill.svg"

const Skills = () => {
  return (
    <>
    <div className="general">
    <div className="Skill">
        <h2 className="titulo_skill">Skills</h2>

        <ul className="sk">
            <li>Problem-solving</li>
            <li>Teamwork</li>
            <li>Effective comunication</li>
            <li>Adaptability</li>
            <li>Time management</li>
            <li>Proactivity</li>
        </ul>
    </div>

    <div className="img_div">
        <img src={img_div} alt="imagen_div" />
    </div>
    
    </div>
    </>
  )
}

export default Skills