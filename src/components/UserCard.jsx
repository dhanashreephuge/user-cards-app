import React from 'react'

export default function UserCard({ user, onEdit }) {
  return (
    <div className="card">
      <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
      <div>
        <h3>{user.name}</h3>
        <p>Age: {user.age}</p>
        <p>Profession: {user.profession}</p>
      </div>
      <button className="btn" onClick={onEdit}>Edit</button>
    </div>
  )
}