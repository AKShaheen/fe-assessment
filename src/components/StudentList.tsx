"use client"
// @ts-nocheck
// TODO: fix types later
// NOTE: this component was written quickly for demo, needs cleanup

import { useState, useEffect } from 'react'

export default function StudentList({ schoolName }) {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [sort, setSort] = useState('asc')
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [programs, setPrograms] = useState([])
  const [stats, setStats] = useState(null)
  const [editMode, setEditMode] = useState(false)
  const [editData, setEditData] = useState({})
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch('/api/students')
      .then(res => res.json())
      .then(data => {
        setStudents(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err)
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    fetch('/api/programs')
      .then(res => res.json())
      .then(data => setPrograms(data))
      .catch(err => {})
  }, [])

  useEffect(() => {
    fetch('/api/dashboard/stats')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => {})
  }, [])

  // filter and search
  var filteredStudents = students.filter(s => {
    if (filter !== 'all' && s.status !== filter) return false
    if (search) {
      const q = search.toLowerCase()
      if (!s.first_name.toLowerCase().includes(q) && !s.last_name.toLowerCase().includes(q) && !s.email.toLowerCase().includes(q)) return false
    }
    return true
  })

  // sort
  filteredStudents = filteredStudents.sort((a, b) => {
    const nameA = a.first_name + ' ' + a.last_name
    const nameB = b.first_name + ' ' + b.last_name
    if (sort === 'asc') return nameA > nameB ? 1 : -1
    else return nameA < nameB ? 1 : -1
  })

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this student?')) {
      try {
        await fetch('/api/students/' + id, { method: 'DELETE' })
        setStudents(students.filter(s => s.id !== id))
      } catch (e) {}
    }
  }

  const handleEdit = (student) => {
    setSelectedStudent(student)
    setEditData({
      first_name: student.first_name,
      last_name: student.last_name,
      email: student.email,
      phone: student.phone || '',
      status: student.status,
      program_id: student.program_id || '',
    })
    setEditMode(true)
    setShowModal(true)
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const res = await fetch('/api/students/' + selectedStudent.id, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editData),
      })
      const updated = await res.json()
      setStudents(students.map(s => s.id === updated.id ? updated : s))
      setShowModal(false)
      setEditMode(false)
      setSaving(false)
    } catch (e) {
      setSaving(false)
      alert('Failed to save')
    }
  }

  const getStatusColor = (status) => {
    if (status === 'active') return '#22c55e'
    else if (status === 'inactive') return '#ef4444'
    else if (status === 'graduated') return '#3b82f6'
    else return '#9ca3af'
  }

  const getProgressPercent = (student) => {
    if (!student.program) return 0
    return Math.min(100, Math.round((student.current_hours / student.program.total_hours) * 100))
  }

  if (loading) return <div style={{ padding: '40px', textAlign: 'center', fontSize: '18px', color: '#666' }}>Loading students...</div>
  if (error) return <div style={{ padding: '40px', textAlign: 'center', fontSize: '18px', color: 'red' }}>Error loading students</div>

  return (
    <div style={{ padding: '24px', fontFamily: 'system-ui, sans-serif' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid #e5e7eb', paddingBottom: '16px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#111827', margin: 0 }}>{schoolName || 'School Name'}</h1>
          <p style={{ color: '#6b7280', margin: '4px 0 0 0' }}>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        <button
          onClick={() => { setSelectedStudent(null); setEditMode(false); setEditData({ first_name: '', last_name: '', email: '', phone: '', status: 'active', program_id: '' }); setShowModal(true); }}
          style={{ backgroundColor: '#22c55e', color: 'white', padding: '10px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '600', fontSize: '14px' }}
        >
          + Add Student
        </button>
      </div>

      {/* Stats */}
      {stats && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
          <div style={{ padding: '16px', backgroundColor: '#f0fdf4', borderRadius: '12px', border: '1px solid #bbf7d0' }}>
            <p style={{ color: '#15803d', fontSize: '12px', fontWeight: '500', margin: 0 }}>Active Students</p>
            <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#15803d', margin: '4px 0 0 0' }}>{stats.active_students}</p>
          </div>
          <div style={{ padding: '16px', backgroundColor: '#fef2f2', borderRadius: '12px', border: '1px solid #fecaca' }}>
            <p style={{ color: '#dc2626', fontSize: '12px', fontWeight: '500', margin: 0 }}>Inactive Students</p>
            <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#dc2626', margin: '4px 0 0 0' }}>{stats.inactive_students}</p>
          </div>
          <div style={{ padding: '16px', backgroundColor: '#eff6ff', borderRadius: '12px', border: '1px solid #bfdbfe' }}>
            <p style={{ color: '#2563eb', fontSize: '12px', fontWeight: '500', margin: 0 }}>Graduated</p>
            <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#2563eb', margin: '4px 0 0 0' }}>{stats.graduated_students}</p>
          </div>
          <div style={{ padding: '16px', backgroundColor: '#fefce8', borderRadius: '12px', border: '1px solid #fef08a' }}>
            <p style={{ color: '#ca8a04', fontSize: '12px', fontWeight: '500', margin: 0 }}>Clocked In Today</p>
            <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#ca8a04', margin: '4px 0 0 0' }}>{stats.clocked_in_today}</p>
          </div>
        </div>
      )}

      {/* Filters */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', alignItems: 'center' }}>
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px', width: '300px', outline: 'none' }}
        />
        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
          style={{ padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px', cursor: 'pointer', outline: 'none' }}
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="graduated">Graduated</option>
        </select>
        <button
          onClick={() => setSort(sort === 'asc' ? 'desc' : 'asc')}
          style={{ padding: '8px 16px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px', cursor: 'pointer', backgroundColor: 'white' }}
        >
          Sort {sort === 'asc' ? '↑' : '↓'}
        </button>
        <span style={{ marginLeft: 'auto', color: '#6b7280', fontSize: '14px' }}>
          <strong>{filteredStudents.length}</strong> students
        </span>
      </div>

      {/* Student Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
        {filteredStudents.map(student => (
          <div key={student.id} style={{ border: '1px solid #e5e7eb', borderRadius: '12px', padding: '16px', backgroundColor: 'white', cursor: 'pointer', transition: 'box-shadow 0.2s' }}
            onClick={() => { setSelectedStudent(student); setEditMode(false); setShowModal(true); }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'}
            onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', fontWeight: 'bold', color: '#374151' }}>
                {student.first_name[0]}{student.last_name[0]}
              </div>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '12px', fontWeight: '500', color: getStatusColor(student.status) }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: getStatusColor(student.status) }}></span>
                {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
              </span>
            </div>
            <h3 style={{ fontSize: '14px', fontWeight: 'bold', color: '#111827', margin: '0 0 4px 0' }}>{student.first_name} {student.last_name}</h3>
            <p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 12px 0' }}>{student.program ? student.program.name : 'No Program'}</p>

            {/* Progress bar */}
            <div style={{ marginBottom: '4px' }}>
              <div style={{ height: '6px', backgroundColor: '#e5e7eb', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: getProgressPercent(student) + '%', backgroundColor: getProgressPercent(student) >= 100 ? '#3b82f6' : getProgressPercent(student) >= 50 ? '#22c55e' : '#f59e0b', borderRadius: '3px', transition: 'width 0.3s' }}></div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginTop: '4px' }}>
                <span style={{ color: '#6b7280' }}>Hours Logged</span>
                <span><strong>{Math.round(student.current_hours)}</strong> / {student.program ? student.program.total_hours : '?'} hrs</span>
              </div>
            </div>

            {/* Action buttons */}
            <div style={{ display: 'flex', gap: '8px', marginTop: '12px', borderTop: '1px solid #f3f4f6', paddingTop: '12px' }}>
              <button
                onClick={(e) => { e.stopPropagation(); handleEdit(student); }}
                style={{ flex: 1, padding: '6px', fontSize: '12px', borderRadius: '6px', border: '1px solid #d1d5db', backgroundColor: 'white', cursor: 'pointer' }}
              >
                Edit
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); handleDelete(student.id); }}
                style={{ flex: 1, padding: '6px', fontSize: '12px', borderRadius: '6px', border: '1px solid #fecaca', backgroundColor: '#fef2f2', color: '#dc2626', cursor: 'pointer' }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredStudents.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 0', color: '#9ca3af' }}>
          <p style={{ fontSize: '16px' }}>No students found</p>
        </div>
      )}

      {/* Modal - handles both view, edit, and add */}
      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}
          onClick={() => setShowModal(false)}
        >
          <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '24px', width: '500px', maxHeight: '80vh', overflowY: 'auto' }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: 'bold', margin: 0 }}>
                {selectedStudent && !editMode ? 'Student Details' : selectedStudent && editMode ? 'Edit Student' : 'Add New Student'}
              </h2>
              <button onClick={() => setShowModal(false)} style={{ border: 'none', background: 'none', fontSize: '20px', cursor: 'pointer', color: '#6b7280' }}>✕</button>
            </div>

            {selectedStudent && !editMode ? (
              // View mode
              <div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div><p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 2px 0' }}>First Name</p><p style={{ margin: 0, fontWeight: '500' }}>{selectedStudent.first_name}</p></div>
                  <div><p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 2px 0' }}>Last Name</p><p style={{ margin: 0, fontWeight: '500' }}>{selectedStudent.last_name}</p></div>
                  <div><p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 2px 0' }}>Email</p><p style={{ margin: 0, fontWeight: '500' }}>{selectedStudent.email}</p></div>
                  <div><p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 2px 0' }}>Phone</p><p style={{ margin: 0, fontWeight: '500' }}>{selectedStudent.phone || 'N/A'}</p></div>
                  <div><p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 2px 0' }}>Status</p><p style={{ margin: 0, fontWeight: '500', color: getStatusColor(selectedStudent.status) }}>{selectedStudent.status}</p></div>
                  <div><p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 2px 0' }}>Program</p><p style={{ margin: 0, fontWeight: '500' }}>{selectedStudent.program ? selectedStudent.program.name : 'None'}</p></div>
                  <div><p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 2px 0' }}>Hours</p><p style={{ margin: 0, fontWeight: '500' }}>{Math.round(selectedStudent.current_hours)} / {selectedStudent.program ? selectedStudent.program.total_hours : '?'}</p></div>
                </div>
                <div style={{ display: 'flex', gap: '8px', marginTop: '20px' }}>
                  <button onClick={() => handleEdit(selectedStudent)} style={{ flex: 1, padding: '10px', backgroundColor: '#22c55e', color: 'white', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '500' }}>Edit</button>
                  <button onClick={() => { handleDelete(selectedStudent.id); setShowModal(false); }} style={{ flex: 1, padding: '10px', backgroundColor: '#fef2f2', color: '#dc2626', borderRadius: '8px', border: '1px solid #fecaca', cursor: 'pointer', fontWeight: '500' }}>Delete</button>
                </div>
              </div>
            ) : (
              // Edit/Add mode
              <div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <label style={{ fontSize: '12px', color: '#6b7280', display: 'block', marginBottom: '4px' }}>First Name *</label>
                    <input value={editData.first_name || ''} onChange={e => setEditData({...editData, first_name: e.target.value})}
                      style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px', boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '12px', color: '#6b7280', display: 'block', marginBottom: '4px' }}>Last Name *</label>
                    <input value={editData.last_name || ''} onChange={e => setEditData({...editData, last_name: e.target.value})}
                      style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px', boxSizing: 'border-box' }} />
                  </div>
                  <div style={{ gridColumn: 'span 2' }}>
                    <label style={{ fontSize: '12px', color: '#6b7280', display: 'block', marginBottom: '4px' }}>Email *</label>
                    <input type="email" value={editData.email || ''} onChange={e => setEditData({...editData, email: e.target.value})}
                      style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px', boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '12px', color: '#6b7280', display: 'block', marginBottom: '4px' }}>Phone</label>
                    <input value={editData.phone || ''} onChange={e => setEditData({...editData, phone: e.target.value})}
                      style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px', boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '12px', color: '#6b7280', display: 'block', marginBottom: '4px' }}>Status</label>
                    <select value={editData.status || 'active'} onChange={e => setEditData({...editData, status: e.target.value})}
                      style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px', boxSizing: 'border-box' }}>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="graduated">Graduated</option>
                    </select>
                  </div>
                  <div style={{ gridColumn: 'span 2' }}>
                    <label style={{ fontSize: '12px', color: '#6b7280', display: 'block', marginBottom: '4px' }}>Program</label>
                    <select value={editData.program_id || ''} onChange={e => setEditData({...editData, program_id: e.target.value})}
                      style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px', boxSizing: 'border-box' }}>
                      <option value="">No Program</option>
                      {programs.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', marginTop: '20px' }}>
                  <button onClick={() => setShowModal(false)} style={{ flex: 1, padding: '10px', backgroundColor: 'white', borderRadius: '8px', border: '1px solid #d1d5db', cursor: 'pointer', fontWeight: '500' }}>Cancel</button>
                  <button onClick={editMode ? handleSave : async () => {
                    setSaving(true);
                    try {
                      const res = await fetch('/api/students', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(editData) });
                      if (res.ok) {
                        const newStudent = await res.json();
                        setStudents([...students, newStudent]);
                        setShowModal(false);
                      } else {
                        const err = await res.json();
                        alert(err.error || 'Failed to add student');
                      }
                    } catch(e) { alert('Failed to add student'); }
                    setSaving(false);
                  }} disabled={saving} style={{ flex: 1, padding: '10px', backgroundColor: saving ? '#86efac' : '#22c55e', color: 'white', borderRadius: '8px', border: 'none', cursor: saving ? 'not-allowed' : 'pointer', fontWeight: '500' }}>
                    {saving ? 'Saving...' : editMode ? 'Save Changes' : 'Add Student'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
