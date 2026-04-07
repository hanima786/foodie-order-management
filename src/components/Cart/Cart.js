import React, { useState, useEffect } from 'react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useOrders } from '../../contexts/OrderContext';
import { CheckoutForm } from './CheckoutForm';

export const Cart = ({ isOpen, onClose }) => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, total } = useCart();
  const { addOrder } = useOrders();
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleCheckout = (customerInfo) => {
    addOrder(cartItems, customerInfo);
    setOrderPlaced(true);
    clearCart();
    setTimeout(() => {
      setOrderPlaced(false);
      setShowCheckout(false);
      onClose();
    }, 3000);
  };

  if (!isOpen) return null;

  if (orderPlaced) {
    return (
      <div style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          backgroundColor: 'white',
          borderRadius: '0.5rem',
          padding: '2rem',
          maxWidth: '24rem',
          width: '100%',
          textAlign: 'center'
        }}>
          <div style={{
            width: '4rem',
            height: '4rem',
            backgroundColor: '#dcfce7',
            borderRadius: '9999px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1rem'
          }}>
            <ShoppingBag style={{ height: '2rem', width: '2rem', color: '#16a34a' }} />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#111827', marginBottom: '0.5rem' }}>
            Order Placed Successfully!
          </h2>
          <p style={{ color: '#4b5563', marginBottom: '1rem' }}>
            Thank you for your order. We'll start preparing it right away!
          </p>
          <div style={{
            backgroundColor: '#ffedd5',
            border: '1px solid #fed7aa',
            borderRadius: '0.5rem',
            padding: '0.75rem'
          }}>
            <p style={{ fontSize: '0.875rem', color: '#c2410c' }}>
              You'll receive updates about your order status via email and SMS.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      zIndex: 50
    }}>
      <div style={{
        position: 'fixed',
        right: 0,
        top: 0,
        height: '100%',
        width: '100%',
        maxWidth: '24rem',
        backgroundColor: 'white',
        boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
        transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.3s ease-in-out'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1.5rem',
            borderBottom: '1px solid #e5e7eb'
          }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#111827' }}>Your Cart</h2>
            <button
              onClick={onClose}
              style={{
                padding: '0.5rem',
                borderRadius: '9999px',
                transition: 'background-color 0.2s'
              }}
              aria-label="Close cart"
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <X style={{ height: '1.5rem', width: '1.5rem' }} />
            </button>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
            {cartItems.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                <ShoppingBag style={{ height: '3rem', width: '3rem', color: '#9ca3af', margin: '0 auto 1rem' }} />
                <p style={{ color: '#6b7280' }}>Your cart is empty</p>
              </div>
            ) : (
              <div style={{ display: 'grid', rowGap: '1rem' }}>
                {cartItems.map(item => (
                  <div key={item.id} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    backgroundColor: '#f9fafb',
                    padding: '1rem',
                    borderRadius: '0.5rem'
                  }}>
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: '4rem', height: '4rem', objectFit: 'cover', borderRadius: '0.5rem' }}
                    />
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontWeight: '600', color: '#111827' }}>{item.name}</h3>
                      <p style={{ color: '#f97316', fontWeight: 'bold' }}>Rs.{item.price.toFixed(2)}</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <button
                        onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        style={{ padding: '0.25rem', borderRadius: '0.25rem' }}
                      >
                        <Minus style={{ height: '1rem', width: '1rem' }} />
                      </button>
                      <span style={{ width: '2rem', textAlign: 'center' }}>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        style={{ padding: '0.25rem', borderRadius: '0.25rem' }}
                      >
                        <Plus style={{ height: '1rem', width: '1rem' }} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      style={{ padding: '0.25rem', borderRadius: '0.25rem', color: '#dc2626' }}
                    >
                      <X style={{ height: '1rem', width: '1rem' }} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {cartItems.length > 0 && (
            <div style={{ borderTop: '1px solid #e5e7eb', padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#111827' }}>Total:</span>
                <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#f97316' }}>Rs.{total.toFixed(2)}</span>
              </div>
              {!showCheckout ? (
                <button
                  onClick={() => setShowCheckout(true)}
                  style={{
                    width: '100%',
                    backgroundColor: '#f97316',
                    color: 'white',
                    padding: '0.75rem',
                    borderRadius: '0.5rem',
                    fontWeight: '600',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#ea580c'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#f97316'}
                >
                  Proceed to Checkout
                </button>
              ) : (
                <CheckoutForm
                  onSubmit={handleCheckout}
                  onCancel={() => setShowCheckout(false)}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
