import React, { useState } from 'react';
import { getProjects } from '../Api';
function SkillSearch() {
  const [skill, setSkill] = useState('');
  const [results, setResults] = useState([]);
  function handleSearch() {
    getProjects(skill).then(setResults);
  }
  return (
    <div>
      <input value={skill} onChange={e => setSkill(e.target.value)} placeholder="Search by skill"/>
      <button onClick={handleSearch}>Search</button>
      <ul>
      {results.map(p => <li key={p.id}>{p.title}: {p.description}</li>)}
      </ul>
    </div>
  );
}
export default SkillSearch;
