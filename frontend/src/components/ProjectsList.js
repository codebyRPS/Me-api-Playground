import React, { useEffect, useState } from 'react';
import { getProjects } from '../Api';
function ProjectsList() {
  const [projects, setProjects] = useState([]);
  useEffect(() => {
    getProjects().then(setProjects);
  }, []);
  return (
    <div>
      <h2>Projects</h2>
      <ul>
      {projects.map(p => <li key={p.id}>{p.title}</li>)}
      </ul>
    </div>
  );
}
export default ProjectsList;
