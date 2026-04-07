import React, { useState } from 'react';
import { ShoppingCart, User, LogOut, Settings, ChefHat } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';

const styles = {
  header: {
    backgroundColor: '#FFFFFF',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 50,
  },
  container: {
    maxWidth: '80rem', // max-w-7xl
    margin: '0 auto',
    padding: '0 1rem', // px-4
  },
  inner: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '4rem',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
  },
  logoText: {
    fontSize: '1.5rem', // text-2xl
    fontWeight: '700',
    color: '#111827',
  },
  nav: {
    display: 'flex',
    gap: '2rem',
  },
  navButton: (active) => ({
    fontSize: '0.875rem',
    fontWeight: '500',
    color: active ? '#F97316' : '#374151',
    borderBottom: active ? '2px solid #F97316' : 'none',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
  }),
  rightActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  iconButton: {
    position: 'relative',
    padding: '0.5rem',
    color: '#374151',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
  },
  iconButtonHover: {
    color: '#F97316',
  },
  cartBadge: {
    position: 'absolute',
    top: '-0.25rem',
    right: '-0.25rem',
    backgroundColor: '#F97316',
    color: '#FFFFFF',
    fontSize: '0.75rem',
    borderRadius: '9999px',
    height: '1.25rem',
    width: '1.25rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userMenu: {
    position: 'absolute',
    right: 0,
    marginTop: '0.5rem',
    width: '12rem',
    backgroundColor: '#FFFFFF',
    borderRadius: '0.375rem',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    padding: '0.25rem 0',
    zIndex: 50,
  },
  userMenuItem: {
    display: 'block',
    width: '100%',
    padding: '0.5rem 1rem',
    fontSize: '0.875rem',
    color: '#374151',
    background: 'none',
    border: 'none',
    textAlign: 'left',
    cursor: 'pointer',
  },
  userMenuItemHover: {
    backgroundColor: '#F3F4F6',
  },
};

export const Header = ({ onCartOpen, onAdminOpen, activeView, setActiveView }) => {
  const { user, logout, isAdmin } = useAuth();
  const { itemCount } = useCart();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [hovered, setHovered] = useState('');

  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <div style={styles.inner}>
          {/* Logo */}
          <div
            style={styles.logo}
            onClick={() => setActiveView('menu')}
          >
            <ChefHat size={32} color="#F97316" style={{ marginRight: '0.5rem' }} />
            <h1 style={styles.logoText}>Foodie</h1>
          </div>

          {/* Navigation */}
          <nav style={{ ...styles.nav, display: window.innerWidth >= 768 ? 'flex' : 'none' }}>
            {['menu', 'about', 'contact'].map((view) => (
              <button
                key={view}
                onClick={() => setActiveView(view)}
                style={styles.navButton(activeView === view)}
              >
                {view.charAt(0).toUpperCase() + view.slice(1)}
              </button>
            ))}
          </nav>

          {/* Right side actions */}
          <div style={styles.rightActions}>
            {/* Cart */}
            <button
              onClick={onCartOpen}
              style={{
                ...styles.iconButton,
                color: hovered === 'cart' ? styles.iconButtonHover.color : styles.iconButton.color,
              }}
              onMouseEnter={() => setHovered('cart')}
              onMouseLeave={() => setHovered('')}
            >
              <ShoppingCart size={24} />
              {itemCount > 0 && (
                <span style={styles.cartBadge}>{itemCount}</span>
              )}
            </button>

            {/* User menu */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                style={{
                  ...styles.iconButton,
                  color: hovered === 'user' ? styles.iconButtonHover.color : styles.iconButton.color,
                }}
                onMouseEnter={() => setHovered('user')}
                onMouseLeave={() => setHovered('')}
              >
                <User size={24} />
              </button>

              {showUserMenu && (
                <div style={styles.userMenu}>
                  {user ? (
                    <>
                      {isAdmin && (
                        <button
                          onClick={onAdminOpen}
                          style={styles.userMenuItem}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = styles.userMenuItemHover.backgroundColor}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                          <Settings size={16} style={{ marginRight: '0.5rem', display: 'inline' }} />
                          Admin Dashboard
                        </button>
                      )}
                      <button
                        onClick={logout}
                        style={styles.userMenuItem}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = styles.userMenuItemHover.backgroundColor}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      >
                        <LogOut size={16} style={{ marginRight: '0.5rem', display: 'inline' }} />
                        Logout
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={onAdminOpen}
                      style={styles.userMenuItem}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = styles.userMenuItemHover.backgroundColor}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      <User size={16} style={{ marginRight: '0.5rem', display: 'inline' }} />
                      Admin Login
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
