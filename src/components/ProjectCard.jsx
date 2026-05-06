function ProjectCard({ title, description }) {
  return (
    <div className="card mb-3 shadow-sm">
      <img
        src="https://via.placeholder.com/600x200"
        className="card-img-top"
        alt="project"
      />
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{description}</p>
      </div>
    </div>
  );
}
export default ProjectCard;