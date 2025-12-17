import React, { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '../store';
import { fetchCart, removeFromCart } from '../store/cartSlice';

export const Cart: React.FC = () => {
  const dispatch = useAppDispatch();
  const { data, status } = useAppSelector((state) => state.cart);

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  if (status === 'loading' && data.items.length === 0) return <div>Loading Cart...</div>;

  return (
    <div style={{ border: '1px solid #ddd', padding: '1rem', borderRadius: '8px', background: '#f9f9f9' }}>
      <h2>Shopping Cart</h2>
      {data.items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {data.items.map((item) => (
            <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>
              <div>
                <strong>{item.product.name}</strong> x {item.quantity}
                <br />
                <small>${Number(item.product.price).toFixed(2)} each</small>
              </div>
              <button 
                onClick={() => dispatch(removeFromCart(item.id))}
                style={{ background: '#dc3545', color: '#white', border: 'none', padding: '0.2rem 0.5rem', cursor: 'pointer', height: 'fit-content' }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
      <hr />
      <div style={{ marginTop: '1rem' }}>
        <p><strong>Total Items:</strong> {data.totalCount}</p>
        <p><strong>Total Price:</strong> ${data.totalPrice.toFixed(2)}</p>
      </div>
    </div>
  );
};