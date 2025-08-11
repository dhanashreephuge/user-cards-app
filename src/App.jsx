import React, { useState } from 'react'
import UserCard from './components/UserCard'
import EditModal from './components/EditModal'

export default function App() {
  const [users, setUsers] = useState([
    { id: 1, name: 'Alice Johnson', age: 28, profession: 'Product Designer' },
    { id: 2, name: 'Bob Patel', age: 34, profession: 'Frontend Developer' },
    { id: 3, name: 'Cara Singh', age: 22, profession: 'Student' }
  ])
  const [editingUser, setEditingUser] = useState(null)

  const handleEdit = (user) => setEditingUser(user)

  const handleSave = (updatedUser) => {
    setUsers((prev) => prev.map((u) => (u.id === updatedUser.id ? updatedUser : u)))
    setEditingUser(null)
  }

  return (
    <div className="app">
      <header>
        <h1>User Cards App</h1>
        <p>Click edit to update user details.</p>
      </header>
      <main>
        <section className="cards-grid">
          {users.map((user) => (
            <UserCard key={user.id} user={user} onEdit={() => handleEdit(user)} />
          ))}
        </section>
      </main>
      {editingUser && (
        <EditModal user={editingUser} onSave={handleSave} onCancel={() => setEditingUser(null)} />
      )}
    </div>
  )
}