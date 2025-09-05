import React from 'react';
import Profile from './components/Profile';
import SkillSearch from './components/SkillSearch';
import ProjectsList from './components/ProjectsList';

function App() {
  return (
    <div>
      <h1>Me-API Playground</h1>
      <Profile />
      <SkillSearch />
      <ProjectsList />
    </div>
  );
}
export default App;
