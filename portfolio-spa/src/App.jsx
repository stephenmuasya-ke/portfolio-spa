import { useState } from "react";
import Navbar from "./components/Navbar";
import ProjectList from "./components/ProjectList";
import AddProjectForm from "./components/AddProjectForm";

function App() {
  const [projects, setProjects] = useState([
    { id: 1, title: "Portfolio Website", description: "My personal site" },
    { id: 2, title: "E-commerce App", description: "Online store" },
  ]);

  const addProject = (project) => {
    setProjects([...projects, { ...project, id: Date.now() }]);
  };

return (
  <div className="container">
    <Navbar />
    <h1>My Projects</h1>

    <AddProjectForm addProject={addProject} />

    <ProjectList projects={projects} />
  </div>
);
}

export default App;

