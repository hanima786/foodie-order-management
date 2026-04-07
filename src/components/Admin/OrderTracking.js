import React, { useState } from 'react';
import { Clock, CheckCircle, Truck, Package, User, Phone, Mail, MapPin } from 'lucide-react';
import { useOrders } from '../../contexts/OrderContext';

export const OrderTracking = () => {
  const { orders, updateOrderStatus } = useOrders();
  const [selectedOrder, setSelectedOrder] = useState(null);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock className="icon-yellow" />;
      case 'confirmed':
        return <CheckCircle className="icon-blue" />;
      case 'preparing':
        return <Package className="icon-orange" />;
      case 'ready':
        return <CheckCircle className="icon-green" />;
      case 'delivered':
        return <Truck className="icon-green-dark" />;
      default:
        return <Clock className="icon-gray" />;
    }
  };

  return (
    <>
      <style>{`
        .container { display: flex; flex-direction: column; gap: 1.5rem; }
        .header { display: flex; justify-content: space-between; align-items: center; }
        .title { font-size: 1.5rem; font-weight: bold; color: #111827; }
        .subtitle { font-size: 0.875rem; color: #4B5563; }

        .grid { display: grid; grid-template-columns: 1fr; gap: 1.5rem; }
        @media(min-width: 1024px) {
          .grid { grid-template-columns: 1fr 1fr; }
        }

        .order-list { display: flex; flex-direction: column; gap: 0.75rem; max-height: 24rem; overflow-y: auto; }

        .order-card { border: 1px solid #E5E7EB; padding: 1rem; border-radius: 0.5rem; cursor: pointer; transition: border-color 0.2s, background 0.2s; }
        .order-card:hover { border-color: #D1D5DB; }
        .order-card.active { border-color: #FB923C; background: #FFF7ED; }

        .order-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem; }
        .order-id { font-weight: 600; color: #111827; }
        .order-name { font-size: 0.875rem; color: #6B7280; }
        .order-price { font-weight: 700; color: #F97316; }
        .order-date { font-size: 0.75rem; color: #9CA3AF; }
        .order-status { display: inline-flex; align-items: center; padding: 0.125rem 0.5rem; border-radius: 9999px; font-size: 0.75rem; font-weight: 500; }
        .status-yellow { background: #FEF9C3; color: #92400E; }
        .status-blue { background: #DBEAFE; color: #1E40AF; }
        .status-orange { background: #FFEDD5; color: #9A3412; }
        .status-green { background: #D1FAE5; color: #065F46; }
        .status-green-dark { background: #BBF7D0; color: #166534; }
        .status-gray { background: #F3F4F6; color: #374151; }

        .details-card { background: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 0.5rem; padding: 1.5rem; }
        .details-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; }
        .details-title { font-size: 1.25rem; font-weight: 700; color: #111827; }
        .details-subtitle { font-size: 0.875rem; color: #6B7280; }
        .details-price { font-size: 1.5rem; font-weight: 700; color: #F97316; }

        .select { width: 100%; padding: 0.5rem; border: 1px solid #D1D5DB; border-radius: 0.375rem; }
        .select:focus { outline: none; border-color: #FB923C; box-shadow: 0 0 0 2px rgba(251, 146, 60, 0.4); }

        .customer-info, .item-list { margin-bottom: 1.5rem; }
        .info-line { display: flex; align-items: center; gap: 0.5rem; font-size: 0.875rem; color: #6B7280; }
        .item-card { display: flex; align-items: center; gap: 0.75rem; background: #F9FAFB; padding: 0.5rem; border-radius: 0.375rem; }

        .item-img { width: 3rem; height: 3rem; object-fit: cover; border-radius: 0.375rem; }
        .item-name { font-weight: 500; color: #111827; }
        .item-qty { font-size: 0.75rem; color: #6B7280; }
        .item-price { font-weight: 600; color: #F97316; }

        .empty { background: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 0.5rem; padding: 2rem; text-align: center; color: #6B7280; }
        
        .icon-yellow { color: #FACC15; width: 1rem; height: 1rem; }
        .icon-blue { color: #3B82F6; width: 1rem; height: 1rem; }
        .icon-orange { color: #F97316; width: 1rem; height: 1rem; }
        .icon-green { color: #10B981; width: 1rem; height: 1rem; }
        .icon-green-dark { color: #059669; width: 1rem; height: 1rem; }
        .icon-gray { color: #9CA3AF; width: 1rem; height: 1rem; }
      `}</style>

      <div className="container">
        <div className="header">
          <h2 className="title">Order Tracking</h2>
          <div className="subtitle">Total Orders: {orders.length}</div>
        </div>

        {orders.length === 0 ? (
          <div className="empty">
            <Package className="icon-gray" />
            <p>No orders yet</p>
          </div>
        ) : (
          <div className="grid">
            <div>
              <h3 className="details-title">Recent Orders</h3>
              <div className="order-list">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className={`order-card ${selectedOrder?.id === order.id ? 'active' : ''}`}
                    onClick={() => setSelectedOrder(order)}
                  >
                    <div className="order-header">
                      <div>
                        <p className="order-id">Order #{order.id}</p>
                        <p className="order-name">{order.customerInfo.name}</p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <p className="order-price">${order.total.toFixed(2)}</p>
                        <p className="order-date">{new Date(order.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className={`order-status status-${order.status}`}>
                        {getStatusIcon(order.status)}
                        <span style={{ marginLeft: '0.25rem', textTransform: 'capitalize' }}>{order.status}</span>
                      </span>
                      <p className="order-name">{order.items.length} item{order.items.length !== 1 ? 's' : ''}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="details-title">Order Details</h3>
              {selectedOrder ? (
                <div className="details-card">
                  <div className="details-header">
                    <div>
                      <h4 className="details-title">Order #{selectedOrder.id}</h4>
                      <p className="details-subtitle">
                        Placed on {new Date(selectedOrder.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="details-price">${selectedOrder.total.toFixed(2)}</p>
                    </div>
                  </div>

                  <div className="customer-info">
                    <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 500 }}>Update Status</label>
                    <select
                      value={selectedOrder.status}
                      onChange={(e) => updateOrderStatus(selectedOrder.id, e.target.value)}
                      className="select"
                    >
                      {['pending', 'confirmed', 'preparing', 'ready', 'delivered'].map(status => (
                        <option key={status} value={status}>
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="customer-info">
                    <h5 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Customer Information</h5>
                    <div className="info-line"><User /><span>{selectedOrder.customerInfo.name}</span></div>
                    <div className="info-line"><Mail /><span>{selectedOrder.customerInfo.email}</span></div>
                    <div className="info-line"><Phone /><span>{selectedOrder.customerInfo.phone}</span></div>
                    <div className="info-line"><MapPin /><span>{selectedOrder.customerInfo.address}</span></div>
                  </div>

                  <div>
                    <h5 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Order Items</h5>
                    <div className="item-list">
                      {selectedOrder.items.map(item => (
                        <div key={item.id} className="item-card">
                          <img src={item.image} alt={item.name} className="item-img" />
                          <div>
                            <p className="item-name">{item.name}</p>
                            <p className="item-qty">Quantity: {item.quantity}</p>
                          </div>
                          <p className="item-price">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="empty">
                  <Package className="icon-gray" />
                  <p>Select an order to view details</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
};
