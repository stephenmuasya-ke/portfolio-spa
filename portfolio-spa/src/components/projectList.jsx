import ProjectCard from "./ProjectCard";

function ProjectList({ projects }) {
  return (
    <div style={styles.grid}>
      {projects.length === 0 ? (
        <p style={styles.empty}>No projects yet. Add one above 👆</p>
      ) : (
        projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))
      )}
    </div>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "15px",
    marginTop: "20px",
  },

  empty: {
    textAlign: "center",
    color: "#666",
    gridColumn: "1 / -1",
  },
};

export default ProjectList;