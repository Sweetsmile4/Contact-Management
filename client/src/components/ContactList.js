import React, { useState } from 'react';
import './ContactList.css';

function ContactList({ contacts, onDelete, loading }) {
  const [sortBy, setSortBy] = useState('newest');

  const getSortedContacts = () => {
    const sorted = [...contacts];
    switch (sortBy) {
      case 'newest':
        return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      case 'oldest':
        return sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      case 'name':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return sorted;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const sortedContacts = getSortedContacts();

  return (
    <div className="contact-list">
      <div className="list-header">
        <h2>Contacts ({contacts.length})</h2>
        {contacts.length > 0 && (
          <div className="sort-controls">
            <label htmlFor="sort">Sort by:</label>
            <select 
              id="sort"
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="name">Name (A-Z)</option>
            </select>
          </div>
        )}
      </div>

      {loading && <div className="loading">Loading contacts...</div>}

      {!loading && contacts.length === 0 ? (
        <div className="empty-state">
          <p>No contacts yet. Add your first contact using the form!</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="contacts-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Message</th>
                <th>Added</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {sortedContacts.map(contact => (
                <tr key={contact._id} className="contact-row">
                  <td className="name-cell">{contact.name}</td>
                  <td className="email-cell">{contact.email}</td>
                  <td className="phone-cell">{contact.phone}</td>
                  <td className="message-cell">
                    {contact.message ? (
                      <span title={contact.message}>
                        {contact.message.substring(0, 30)}...
                      </span>
                    ) : (
                      <span className="no-message">—</span>
                    )}
                  </td>
                  <td className="date-cell">{formatDate(contact.createdAt)}</td>
                  <td className="action-cell">
                    <button
                      className="delete-btn"
                      onClick={() => {
                        if (window.confirm('Are you sure you want to delete this contact?')) {
                          onDelete(contact._id);
                        }
                      }}
                      title="Delete contact"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ContactList;
