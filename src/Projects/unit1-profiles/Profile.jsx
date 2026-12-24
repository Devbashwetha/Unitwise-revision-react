import React from 'react'
import profiles from './profiles.js'
function Profile() {
  return (<>
    <div>{profiles.map(profile => (
      <div key={profile.id}>
        <img src={profile.profilephoto} alt={profile.name} />
        <h2>{profile.name}</h2>
        <p>{profile.role}</p>
        <p>{profile.bio}</p>
        <ul>
          {profile.skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      </div>
    ))}</div>
    </>
  )
}

export default Profile