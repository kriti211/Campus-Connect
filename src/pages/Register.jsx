import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('STUDENT');
  const [college, setCollege] = useState('');
  const [skills, setSkills] = useState('');
  const [cgpa, setCgpa] = useState('');
  const [company, setCompany] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const formData = {
      name,
      email,
      password,
      role,
      college,
      skills,
      cgpa,
      company: role === 'ALUMNI' ? company : '', // send company only for alumni
    };

    console.log('Data being sent:', formData);

    try {
      const response = await fetch('http://10.173.122.87:8080/api/students/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      console.log('Response from backend:', data);

      if (!response.ok) throw new Error(data.message || 'Registration failed');

      setSuccess(`Welcome ${data.name}! Registration successful.`);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      console.error('Error:', err);
      setError(err.message || 'Something went wrong');
    }
  }

  return (
    <div className="container" style={{ maxWidth: 640 }}>
      <div className="card" style={{ marginTop: 20, padding: 20 }}>
        <h2>Create account</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <input
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              required
            />
          </div>

          <div className="form-row">
            <input
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              type="email"
              required
            />
          </div>

          <div className="form-row">
            <input
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
            />
          </div>

          <div className="form-row">
            <input
              className="input"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              placeholder="College name"
              required
            />
          </div>

          <div className="form-row">
            <input
              className="input"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              placeholder="Skills (e.g. Java, HTML, CSS)"
            />
          </div>

          <div className="form-row">
            <input
              className="input"
              value={cgpa}
              onChange={(e) => setCgpa(e.target.value)}
              placeholder="Current CGPA"
              type="number"
              step="0.1"
              min="0"
              max="10"
            />
          </div>

          <div className="form-row">
            <label className="small">Are you a student or alumni?</label>
            <select
              className="input"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="STUDENT">Student</option>
              <option value="ALUMNI">Alumni</option>
            </select>
          </div>

          {/* Show company input only when role is ALUMNI */}
          {role === 'ALUMNI' && (
            <div className="form-row">
              <input
                className="input"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Enter your company name"
                required
              />
            </div>
          )}

          {error && <div style={{ color: 'red', marginTop: 10 }}>{error}</div>}
          {success && <div style={{ color: 'green', marginTop: 10 }}>{success}</div>}

          <div style={{ marginTop: 10 }}>
            <button className="btn btn-primary" type="submit">
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
