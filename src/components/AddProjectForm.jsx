import { useState } from "react";

function AddProjectForm({ setProjects }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProject = {
      id: Date.now(),
      title,
      description,
    };

    // update projects in App
    setProjects((prevProjects) => [...prevProjects, newProject]);

    // clear form
    setTitle("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="card p-3 mb-4 shadow-sm">
      <h2 className="mb-3">Add Project</h2>

      <input
       className="form-control mb-2"
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
       className="form-control mb-2"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      ></textarea>

      <button className="btn btn-primary" type="submit">Add</button>
    </form>
  );
}

export default AddProjectForm;