import ProjectCard from "./ProjectCard";

function ProjectList({projects}) {

   return (
    <div className="row">
      {projects.map((project) => (
        <div  className="col-md-6 col-lg-4">
        <ProjectCard
          key={project.id}
          title={project.title}
          description={project.description}
        />
        </div>
      ))}
    </div>
  );
}

export default ProjectList;