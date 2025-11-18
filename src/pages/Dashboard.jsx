import React from 'react'

export default function Dashboard(){
  const user = JSON.parse(localStorage.getItem('cc_user') || 'null')
  return (
    <div className="container">
      <div className="grid grid-2" style={{gap:20, marginTop: 12}}>
        <div>
          <div className="card">
            <h2>Welcome, {user?.name || 'User'}</h2>
            <p className="small">Use the menu to find alumni, start a conversation, or update your profile.</p>
          </div>

          <div style={{marginTop:12}} className="card">
            <h3>Opportunities</h3>
            <p className="small">No new opportunities. Alumni often post internships — check the alumni page.</p>
          </div>
        </div>

        <aside>
          <div className="card">
            <h4>Profile</h4>
            <p className="small">Batch: 2022</p>
            <p className="small">Department: CSE</p>
          </div>
        </aside>
      </div>
    </div>
  )
}
