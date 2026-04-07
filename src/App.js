import React, { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { MenuProvider } from './contexts/MenuContext';
import { CartProvider } from './contexts/CartContext';
import { OrderProvider } from './contexts/OrderContext';
import { Header } from './components/Layout/Header';
import { MenuGrid } from './components/Menu/MenuGrid';
import { Cart } from './components/Cart/Cart';
import { AdminLogin } from './components/Admin/AdminLogin';
import { AdminDashboard } from './components/Admin/AdminDashboard';
import { useAuth } from './contexts/AuthContext';

const styles = {
  appContainer: {
    minHeight: '100vh',
    backgroundColor: '#F9FAFB', // bg-gray-50
  },
  sectionContainer: {
    maxWidth: '64rem', // max-w-4xl
    margin: '0 auto',
    padding: '4rem 1rem', // py-16 px-4
  },
  textCenter: {
    textAlign: 'center',
  },
  heading: {
    fontSize: '2.25rem', // text-4xl
    fontWeight: '700',
    color: '#111827', // text-gray-900
    marginBottom: '2rem', // mb-8
  },
  subHeading: {
    fontSize: '1.5rem', // text-2xl
    fontWeight: '700',
    color: '#111827',
    marginBottom: '1.5rem', // mb-6
  },
  paragraph: {
    color: '#4B5563', // text-gray-600
    marginBottom: '1.5rem',
    fontSize: '1.125rem', // prose-lg equivalent
  },
  contactGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '3rem', // gap-12
  },
  contactGridMd: {
    gridTemplateColumns: '1fr 1fr',
  },
  label: {
    display: 'block',
    fontSize: '0.875rem',
    fontWeight: '500',
    color: '#374151',
    marginBottom: '0.5rem',
  },
  input: {
    width: '100%',
    padding: '0.5rem 0.75rem',
    border: '1px solid #D1D5DB',
    borderRadius: '0.5rem',
    outline: 'none',
    fontSize: '1rem',
  },
  inputFocus: {
    boxShadow: '0 0 0 2px #F97316',
    borderColor: 'transparent',
  },
  button: {
    backgroundColor: '#F97316',
    color: '#FFFFFF',
    padding: '0.5rem 1.5rem',
    borderRadius: '0.5rem',
    fontWeight: '600',
    border: 'none',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
};

const AppContent = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const [adminLoginOpen, setAdminLoginOpen] = useState(false);
  const [adminDashboardOpen, setAdminDashboardOpen] = useState(false);
  const [activeView, setActiveView] = useState('menu');
  const [focusedInput, setFocusedInput] = useState(null);
  const [buttonHover, setButtonHover] = useState(false);

  const { isAdmin } = useAuth();

  const handleAdminOpen = () => {
    if (isAdmin) {
      setAdminDashboardOpen(true);
    } else {
      setAdminLoginOpen(true);
    }
  };

  const handleLoginSuccess = () => {
    setAdminDashboardOpen(true);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    alert('Message sent!');
  };

  const renderContent = () => {
    switch (activeView) {
      case 'menu':
        return <MenuGrid />;
      case 'about':
        return (
          <div style={styles.sectionContainer}>
            <div style={styles.textCenter}>
              <h1 style={styles.heading}>About Foodie</h1>
              <div>
                <p style={styles.paragraph}>
                  Welcome to Foodie, where culinary excellence meets convenience. Since our founding,
                  we've been committed to bringing you the finest dining experience right to your doorstep.
                </p>
                <p style={styles.paragraph}>
                  Our chefs carefully craft each dish using the freshest ingredients, ensuring every meal
                  is a celebration of flavor and quality. From traditional favorites to innovative creations,
                  our menu offers something special for every palate.
                </p>
                <p style={styles.paragraph}>
                  We believe that great food brings people together, and we're honored to be part of your
                  dining journey. Thank you for choosing Foodie – where every meal is prepared with passion
                  and served with pride.
                </p>
              </div>
            </div>
          </div>
        );
      case 'contact':
        return (
          <div style={styles.sectionContainer}>
            <div style={{ ...styles.textCenter, marginBottom: '3rem' }}>
              <h1 style={{ ...styles.heading, marginBottom: '1rem' }}>Contact Us</h1>
              <p style={{ fontSize: '1.25rem', color: '#4B5563' }}>
                We'd love to hear from you!
              </p>
            </div>
            <div style={{ ...styles.contactGrid, ...(window.innerWidth >= 768 ? styles.contactGridMd : {}) }}>
              <div>
                <h2 style={styles.subHeading}>Get in Touch</h2>
                <div>
                  <h3 style={{ fontWeight: '600', color: '#111827' }}>Address</h3>
                  <p style={{ color: '#4B5563' }}>123 Food Street, Culinary District, CD 12345</p>
                  <h3 style={{ fontWeight: '600', color: '#111827', marginTop: '1rem' }}>Phone</h3>
                  <p style={{ color: '#4B5563' }}>(555) 123-FOOD</p>
                  <h3 style={{ fontWeight: '600', color: '#111827', marginTop: '1rem' }}>Email</h3>
                  <p style={{ color: '#4B5563' }}>hello@foodie.com</p>
                  <h3 style={{ fontWeight: '600', color: '#111827', marginTop: '1rem' }}>Hours</h3>
                  <p style={{ color: '#4B5563' }}>Daily: 11:00 AM - 10:00 PM</p>
                </div>
              </div>
              <div>
                <h2 style={styles.subHeading}>Send us a Message</h2>
                <form onSubmit={handleContactSubmit}>
                  <div style={{ marginBottom: '1rem' }}>
                    <label style={styles.label}>Name</label>
                    <input
                      type="text"
                      placeholder="Your name"
                      style={{
                        ...styles.input,
                        ...(focusedInput === 'name' ? styles.inputFocus : {}),
                      }}
                      onFocus={() => setFocusedInput('name')}
                      onBlur={() => setFocusedInput(null)}
                    />
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <label style={styles.label}>Email</label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      style={{
                        ...styles.input,
                        ...(focusedInput === 'email' ? styles.inputFocus : {}),
                      }}
                      onFocus={() => setFocusedInput('email')}
                      onBlur={() => setFocusedInput(null)}
                    />
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <label style={styles.label}>Message</label>
                    <textarea
                      rows="4"
                      placeholder="Your message"
                      style={{
                        ...styles.input,
                        ...(focusedInput === 'message' ? styles.inputFocus : {}),
                      }}
                      onFocus={() => setFocusedInput('message')}
                      onBlur={() => setFocusedInput(null)}
                    />
                  </div>
                  <button
                    type="submit"
                    style={{
                      ...styles.button,
                      backgroundColor: buttonHover ? '#EA580C' : styles.button.backgroundColor,
                    }}
                    onMouseEnter={() => setButtonHover(true)}
                    onMouseLeave={() => setButtonHover(false)}
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        );
      default:
        return <MenuGrid />;
    }
  };

  return (
    <div style={styles.appContainer}>
      <Header
        onCartOpen={() => setCartOpen(true)}
        onAdminOpen={handleAdminOpen}
        activeView={activeView}
        setActiveView={setActiveView}
      />
      {renderContent()}
      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      <AdminLogin
        isOpen={adminLoginOpen}
        onClose={() => setAdminLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
      <AdminDashboard
        isOpen={adminDashboardOpen}
        onClose={() => setAdminDashboardOpen(false)}
      />
    </div>
  );
};

const App = () => (
  <AuthProvider>
    <MenuProvider>
      <CartProvider>
        <OrderProvider>
          <AppContent />
        </OrderProvider>
      </CartProvider>
    </MenuProvider>
  </AuthProvider>
);

export default App;
