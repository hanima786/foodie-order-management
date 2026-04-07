import React, { useState } from 'react';
import { User,  Phone, MapPin } from 'lucide-react';

export const CheckoutForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
    },
    label: {
      display: 'block',
      fontSize: '0.9rem',
      fontWeight: '500',
      color: '#374151', // gray-700
      marginBottom: '0.5rem',
    },
    inputWrapper: {
      position: 'relative',
    },
    icon: {
      position: 'absolute',
      left: '0.75rem',
      top: '50%',
      transform: 'translateY(-50%)',
      height: '1.25rem',
      width: '1.25rem',
      color: '#9CA3AF', // gray-400
    },
    textareaIcon: {
      position: 'absolute',
      left: '0.75rem',
      top: '0.75rem',
      height: '1.25rem',
      width: '1.25rem',
      color: '#9CA3AF',
    },
    input: {
      width: '100%',
      padding: '0.5rem 0.75rem 0.5rem 2.5rem',
      border: '1px solid #D1D5DB', // gray-300
      borderRadius: '0.5rem',
      outline: 'none',
    },
    inputFocus: {
      borderColor: '#FB923C', // orange-500
      boxShadow: '0 0 0 2px #FDBA74', // orange-300 ring effect
    },
    textarea: {
      width: '50%',
      padding: '0.5rem 0.75rem 0.5rem 2.5rem',
      border: '1px solid #D1D5DB',
      borderRadius: '0.5rem',
      outline: 'none',
      resize: 'vertical',
    },
    buttonContainer: {
      display: 'flex',
      gap: '1rem',
      paddingTop: '1rem',
    },
    submitButton: {
      flex: 1,
      backgroundColor: '#22C55E', // green-500
      color: 'white',
      padding: '0.75rem',
      borderRadius: '0.5rem',
      fontWeight: '600',
      border: 'none',
      cursor: 'pointer',
    },
    submitButtonHover: {
      backgroundColor: '#16A34A', // green-600
    },
    cancelButton: {
      flex: 1,
      backgroundColor: '#E5E7EB', // gray-200
      color: '#374151', // gray-700
      padding: '0.75rem',
      borderRadius: '0.5rem',
      fontWeight: '600',
      border: 'none',
      cursor: 'pointer',
    },
    cancelButtonHover: {
      backgroundColor: '#D1D5DB', // gray-300
    },
    title: {
      fontSize: '1.125rem',
      fontWeight: '600',
      color: '#111827',
      marginBottom: '10px',
    },
  };

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Delivery Information</h3>

      <form onSubmit={handleSubmit} style={styles.container}>
        <div>
          <label style={styles.label}>Full Name</label>
          <div style={styles.inputWrapper}>
            <User style={styles.icon} />
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter your full name"
              required
              style={styles.input}
            />
          </div>
        </div>

        {/* <div>
          <label style={styles.label}>Email Address</label>
          <div style={styles.inputWrapper}>
            <Mail style={styles.icon} />
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="Enter your email"
              required
              style={styles.input}
            />
          </div>
        </div> */}

        <div>
          <label style={styles.label}>Phone Number</label>
          <div style={styles.inputWrapper}>
            <Phone style={styles.icon} />
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="Enter your phone number"
              required
              style={styles.input}
            />
          </div>
        </div>

        <div>
          <label style={styles.label}>Delivery Address</label>
          <div style={styles.inputWrapper}>
            <MapPin style={styles.textareaIcon} />
            <textarea
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="Enter your complete delivery address"
              rows={3}
              required
              style={styles.textarea}
            />
          </div>
        </div>

        <div style={styles.buttonContainer}>
          <button type="submit" style={styles.submitButton}>
            Place Order
          </button>
          <button type="button" onClick={onCancel} style={styles.cancelButton}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};
