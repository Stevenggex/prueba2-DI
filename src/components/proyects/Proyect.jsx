import "./Proyect.css";
import img1 from "../../assets/images/web4.png";
import img2 from "../../assets/images/web5.png";
import img3 from "../../assets/images/web6.png";

const Proyect = () => {
  const projectsData = [
    {
      id: 1,
      tag: "Frontend",
      title: "Project - One",
      description: "Some quick example text to build on the card title and make up the bulk of the card's content.",
      image: img1,
      repoLink: "#",
      demoLink: "#"
    },
    {
      id: 2,
      tag: "Backend",
      title: "Project - Two",
      description: "Some quick example text to build on the card title and make up the bulk of the card's content.",
      image: img2,
      repoLink: "#",
      demoLink: "#"
    },
    {
      id: 3,
      tag: "Mobile",
      title: "Project - Three",
      description: "Some quick example text to build on the card title and make up the bulk of the card's content.",
      image: img3,
      repoLink: "#",
      demoLink: "#"
    }
  ];

  return (
    <div className="general_p">
      <div className="p1">
        <h1 className="titulo_p">Projects</h1>
        <p className="text_p">A complete list of my featured projects built with the latest technologies</p>
      </div>
      <div className="imagenes">
        {projectsData.map((project) => (
          <article key={project.id} className={`imagen${project.id}`}>
            <span className="tag">{project.tag}</span>
            <img src={project.image} alt={project.title} />
            <div className="card-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="card-buttons">
                <a href={project.repoLink} className="btn-repository">Repository</a>
                <a href={project.demoLink} className="btn-demo">Demo</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Proyect;