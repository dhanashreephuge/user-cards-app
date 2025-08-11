import React, { useState } from 'react'

export default function EditModal({ user, onSave, onCancel }) {
  const [form, setForm] = useState({ ...user })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: name === 'age' ? Number(value) : value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(form)
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Edit User</h2>
        <form onSubmit={handleSubmit}>
          <input name="name" value={form.name} onChange={handleChange} />
          <input name="age" type="number" value={form.age} onChange={handleChange} />
          <input name="profession" value={form.profession} onChange={handleChange} />
          <div>
            <button type="button" onClick={onCancel}>Cancel</button>
            <button type="submit">Save</button>
          </div>
        </form>
      </div>
    </div>
  )
}