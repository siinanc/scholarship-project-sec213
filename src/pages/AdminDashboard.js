import React, { useState } from 'react';
import './AdminDashboard.css';

function AdminDashboard({ user, onLogout }) {
  const [scholarships, setScholarships] = useState([
    {
      id: 1,
      title: "Merit-Based Excellence Scholarship",
      description: "Awarded to students demonstrating outstanding academic achievement and leadership potential.",
      amount: 5000,
      deadline: "2025-12-31",
      category: "Academic",
      status: "open"
    },
    {
      id: 2,
      title: "STEM Innovation Grant",
      description: "Supporting students pursuing degrees in Science, Technology, Engineering, and Mathematics.",
      amount: 3000,
      deadline: "2025-11-30",
      category: "STEM",
      status: "open"
    },
    {
      id: 3,
      title: "Community Leadership Award",
      description: "Recognizing students who have made significant contributions to their communities.",
      amount: 2000,
      deadline: "2026-01-15",
      category: "Community Service",
      status: "open"
    }
  ]);

  const [applications, setApplications] = useState([
    {
      id: 1,
      studentName: "John Smith",
      email: "john.smith@university.edu",
      scholarship: "Merit-Based Excellence Scholarship",
      gpa: 3.9,
      amount: 5000,
      submittedDate: "2025-01-01",
      status: "pending"
    },
    {
      id: 2,
      studentName: "Sarah Johnson",
      email: "sarah.j@university.edu",
      scholarship: "STEM Innovation Grant",
      gpa: 3.8,
      amount: 3000,
      submittedDate: "2025-10-28",
      status: "under review"
    },
    {
      id: 3,
      studentName: "Michael Chen",
      email: "michael.chen@university.edu",
      scholarship: "Community Leadership Award",
      gpa: 3.7,
      amount: 2000,
      submittedDate: "2025-10-25",
      status: "approved"
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newScholarship, setNewScholarship] = useState({
    title: '',
    description: '',
    amount: '',
    deadline: '',
    category: '',
    status: 'open'
  });

  const handleStatusChange = (appId, newStatus) => {
    setApplications(applications.map(app => 
      app.id === appId ? { ...app, status: newStatus } : app
    ));
  };

  const handleAddScholarship = (e) => {
    e.preventDefault();
    const scholarship = {
      ...newScholarship,
      id: scholarships.length + 1,
      amount: parseInt(newScholarship.amount)
    };
    setScholarships([...scholarships, scholarship]);
    setNewScholarship({
      title: '',
      description: '',
      amount: '',
      deadline: '',
      category: '',
      status: 'open'
    });
    setShowAddForm(false);
  };

  const deleteScholarship = (id) => {
    setScholarships(scholarships.filter(s => s.id !== id));
  };

  const stats = {
    totalScholarships: scholarships.length,
    pendingApplications: applications.filter(app => app.status === 'pending').length,
    approvedApplications: applications.filter(app => app.status === 'approved').length,
    totalAwarded: applications.filter(app => app.status === 'approved')
      .reduce((sum, app) => sum + app.amount, 0)
  };

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <div className="header-left">
          <h1>Scholarship Management - Admin Portal</h1>
        </div>
        <div className="header-right">
          <span>Welcome, {user?.name}</span>
          <button className="logout-btn" onClick={onLogout}>Logout</button>
        </div>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Scholarships</h3>
          <div className="stat-number">{stats.totalScholarships}</div>
        </div>
        <div className="stat-card">
          <h3>Pending Reviews</h3>
          <div className="stat-number">{stats.pendingApplications}</div>
        </div>
        <div className="stat-card">
          <h3>Approved</h3>
          <div className="stat-number">{stats.approvedApplications}</div>
        </div>
        <div className="stat-card">
          <h3>Total Awarded</h3>
          <div className="stat-number">${stats.totalAwarded.toLocaleString()}</div>
        </div>
      </div>

      <div className="admin-content">
        <section className="scholarships-section">
          <div className="section-header">
            <h2>Scholarship Listings</h2>
            <button 
              className="btn-primary"
              onClick={() => setShowAddForm(true)}
            >
              Add Scholarship
            </button>
          </div>

          {showAddForm && (
            <div className="add-scholarship-form">
              <h3>Add New Scholarship</h3>
              <form onSubmit={handleAddScholarship}>
                <div className="form-row">
                  <input
                    type="text"
                    placeholder="Scholarship Title"
                    value={newScholarship.title}
                    onChange={(e) => setNewScholarship({...newScholarship, title: e.target.value})}
                    required
                  />
                  <input
                    type="number"
                    placeholder="Award Amount ($)"
                    value={newScholarship.amount}
                    onChange={(e) => setNewScholarship({...newScholarship, amount: e.target.value})}
                    required
                  />
                </div>
                <textarea
                  placeholder="Description"
                  value={newScholarship.description}
                  onChange={(e) => setNewScholarship({...newScholarship, description: e.target.value})}
                  required
                />
                <div className="form-row">
                  <input
                    type="date"
                    placeholder="Deadline"
                    value={newScholarship.deadline}
                    onChange={(e) => setNewScholarship({...newScholarship, deadline: e.target.value})}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Category"
                    value={newScholarship.category}
                    onChange={(e) => setNewScholarship({...newScholarship, category: e.target.value})}
                    required
                  />
                </div>
                <div className="form-actions">
                  <button type="submit" className="btn-primary">Add Scholarship</button>
                  <button type="button" onClick={() => setShowAddForm(false)}>Cancel</button>
                </div>
              </form>
            </div>
          )}

          <div className="scholarships-grid">
            {scholarships.map(scholarship => (
              <div key={scholarship.id} className="scholarship-card">
                <h4>{scholarship.title}</h4>
                <p>{scholarship.description}</p>
                <div className="scholarship-details">
                  <span className="amount">${scholarship.amount.toLocaleString()}</span>
                  <span className="deadline">Deadline: {scholarship.deadline}</span>
                  <span className={`category ${scholarship.category.toLowerCase()}`}>
                    {scholarship.category}
                  </span>
                </div>
                <div className="scholarship-actions">
                  <button className="btn-edit">Edit</button>
                  <button 
                    className="btn-delete"
                    onClick={() => deleteScholarship(scholarship.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="applications-section">
          <h2>Applications Review</h2>
          <div className="applications-table">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Scholarship</th>
                  <th>GPA</th>
                  <th>Amount</th>
                  <th>Submitted</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications.map(app => (
                  <tr key={app.id}>
                    <td>
                      <div className="student-info">
                        <strong>{app.studentName}</strong>
                        <small>{app.email}</small>
                      </div>
                    </td>
                    <td>{app.scholarship}</td>
                    <td>{app.gpa}</td>
                    <td>${app.amount.toLocaleString()}</td>
                    <td>{app.submittedDate}</td>
                    <td>
                      <span className={`status-badge ${app.status}`}>
                        {app.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        {app.status === 'pending' && (
                          <>
                            <button 
                              className="btn-approve"
                              onClick={() => handleStatusChange(app.id, 'approved')}
                            >
                              Approve
                            </button>
                            <button 
                              className="btn-reject"
                              onClick={() => handleStatusChange(app.id, 'rejected')}
                            >
                              Reject
                            </button>
                          </>
                        )}
                        {app.status === 'under review' && (
                          <button 
                            className="btn-review"
                            onClick={() => handleStatusChange(app.id, 'approved')}
                          >
                            Under Review
                          </button>
                        )}
                        {app.status === 'approved' && (
                          <span className="approved-text">Approved</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

export default AdminDashboard;