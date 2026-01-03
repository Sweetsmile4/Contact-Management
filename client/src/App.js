import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import './App.css';

function App() {
  const [contacts, setContacts] = useState([]);
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // Fetch contacts on component mount
  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';
      const response = await axios.get(`${apiUrl}/api/contacts`);
      if (response.data.success) {
        setContacts(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddContact = async (formData) => {
    try {
      const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';
      const response = await axios.post(`${apiUrl}/api/contacts`, formData);
      if (response.data.success) {
        setContacts([response.data.data, ...contacts]);
        setSuccessMessage('Contact added successfully!');
        setTimeout(() => setSuccessMessage(''), 3000);
      }
    } catch (error) {
      console.error('Error adding contact:', error);
    }
  };

  const handleDeleteContact = async (id) => {
    try {
      const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';
      const response = await axios.delete(`${apiUrl}/api/contacts/${id}`);
      if (response.data.success) {
        setContacts(contacts.filter(contact => contact._id !== id));
        setSuccessMessage('Contact deleted successfully!');
        setTimeout(() => setSuccessMessage(''), 3000);
      }
    } catch (error) {
      console.error('Error deleting contact:', error);
    }
  };

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>Contact Management</h1>
          <p>Manage your contacts efficiently</p>
        </header>

        {successMessage && <div className="success-message">{successMessage}</div>}

        <div className="content">
          <div className="form-section">
            <ContactForm onSubmit={handleAddContact} />
          </div>

          <div className="list-section">
            <ContactList 
              contacts={contacts} 
              onDelete={handleDeleteContact}
              loading={loading}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
