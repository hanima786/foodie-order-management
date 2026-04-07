import React, { createContext, useContext, useState } from 'react';

const OrderContext = createContext(undefined);

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);

  const addOrder = (items, customerInfo) => {
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const newOrder = {
      id: Date.now().toString(),
      items,
      total,
      customerInfo,
      status: 'pending',
      createdAt: new Date(),
    };
    setOrders(prev => [newOrder, ...prev]);
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === orderId ? { ...order, status } : order
      )
    );
  };

  const getOrderById = (orderId) => {
    return orders.find(order => order.id === orderId);
  };

  return (
    <OrderContext.Provider value={{
      orders,
      addOrder,
      updateOrderStatus,
      getOrderById,
    }}>
      {children}
    </OrderContext.Provider>
  );
};
