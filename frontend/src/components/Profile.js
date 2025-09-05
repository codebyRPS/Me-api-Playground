import React, { useEffect, useState } from 'react';
import { getProfile } from '../Api';
function Profile() {
  const [profile, setProfile] = useState(null);
  useEffect(() => {
    getProfile().then(setProfile);
  }, []);
  if (!profile) return <div>Loading...</div>;
  return (
    <div>
      <h2>Your Profile</h2>
      <p>Name: {profile.name}</p>
      <p>Email: {profile.email}</p>
      <p>Education: {profile.education}</p>
      <p>Skills: {profile.skills}</p>
      <p>Links: {profile.links}</p>
    </div>
  );
}
export default Profile;
