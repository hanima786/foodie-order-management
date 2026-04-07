import React from 'react';
import { Plus } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';

export const MenuCard = ({ item }) => {
  const { addToCart } = useCart();

  if (!item.available) {
    return null;
  }

  const styles = {
    card: {
      backgroundColor: '#fff',
      borderRadius: '0.5rem',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      overflow: 'hidden',
      transition: 'box-shadow 0.3s ease',
    },
    cardHover: {
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    },
    imageContainer: {
      position: 'relative',
      overflow: 'hidden',
    },
    image: {
      width: '100%',
      height: '12rem',
      objectFit: 'cover',
      transition: 'transform 0.3s ease',
    },
    overlay: {
      position: 'absolute',
      inset: 0,
      backgroundColor: 'rgba(0,0,0,0)',
      transition: 'background-color 0.3s ease',
    },
    content: {
      padding: '1.5rem',
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '0.5rem',
    },
    title: {
      fontSize: '1.25rem',
      fontWeight: '600',
      color: '#111827',
    },
    price: {
      fontSize: '1.125rem',
      fontWeight: '700',
      color: '#F97316',
    },
    description: {
      fontSize: '0.875rem',
      color: '#4B5563',
      marginBottom: '1rem',
    },
    footer: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    category: {
      display: 'inline-block',
      backgroundColor: '#FFEDD5',
      color: '#C2410C',
      fontSize: '0.75rem',
      padding: '0.25rem 0.5rem',
      borderRadius: '9999px',
    },
    button: {
      backgroundColor: '#F97316',
      color: '#fff',
      padding: '0.5rem 1rem',
      borderRadius: '0.5rem',
      display: 'flex',
      alignItems: 'center',
      border: 'none',
      cursor: 'pointer',
      transition: 'background-color 0.2s ease, transform 0.2s ease',
    },
  };

  return (
    <div
      style={styles.card}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = styles.cardHover.boxShadow)}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = styles.card.boxShadow)}
    >
      <div style={styles.imageContainer}>
        <img
          src={item.image}
          alt={item.name}
          style={styles.image}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        />
        <div style={styles.overlay} />
      </div>

      <div style={styles.content}>
        <div style={styles.header}>
          <h3 style={styles.title}>{item.name}</h3>
          <span style={styles.price}>Rs.{item.price.toFixed(2)}</span>
        </div>

        <p style={styles.description}>{item.description}</p>

        <div style={styles.footer}>
          <span style={styles.category}>{item.category}</span>

          <button
            onClick={() => addToCart(item)}
            style={styles.button}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#EA580C';
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = styles.button.backgroundColor;
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            <Plus style={{ height: '1rem', width: '1rem', marginRight: '0.25rem' }} />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};
