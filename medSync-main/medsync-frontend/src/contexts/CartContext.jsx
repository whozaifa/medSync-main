import React, { createContext, useState, useEffect } from 'react';

const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    // Initialize cart from localStorage if available
    const storedCart = localStorage.getItem('cartItems');
    return storedCart ? JSON.parse(storedCart) : [];
  });

  useEffect(() => {
    // Update localStorage whenever cartItems changes
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (medication, quantity) => {
    const itemToAdd = { ...medication, quantity: quantity };
    setCartItems(prevItems => {
      const existingItemIndex = prevItems.findIndex(item => item.brand_name === medication.brand_name); // Identify item by brand_name (or a unique ID if you have one)

      if (existingItemIndex > -1) {
        // Item already in cart, update quantity
        const updatedItems = [...prevItems];
        updatedItems[existingItemIndex].quantity += quantity;
        return updatedItems;
      } else {
        // Item not in cart, add new item
        return [...prevItems, itemToAdd];
      }
    });
  };

  const removeFromCart = (medicationName) => { // Remove item by medication name (or unique ID)
    setCartItems(prevItems => prevItems.filter(item => item.brand_name !== medicationName));
  };

  const updateQuantity = (medicationName, newQuantity) => {
    setCartItems(prevItems => {
      return prevItems.map(item =>
        item.brand_name === medicationName ? { ...item, quantity: newQuantity } : item
      );
    });
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartContextValue = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  };

  return (
    <CartContext.Provider value={cartContextValue}>
      {children}
    </CartContext.Provider>
  );
};

const useCart = () => {
  return React.useContext(CartContext);
};

export { CartProvider, useCart };