import React from 'react';
import { Product } from '../types';
import { useAppDispatch } from '../store';
import { addToCart } from '../store/cartSlice';

interface Props {
  product: Product;
}

export const ProductCard: React.FC<Props> = ({ product }) => {
  const dispatch = useAppDispatch();

  const handleAdd = () => {
    dispatch(addToCart({ productId: product.id, quantity: 1 }));
  };

  return (
    <div style={{ border: '1px solid #ddd', padding: '1rem', borderRadius: '8px', textAlign: 'center' }}>
      <img src={product.image} alt={product.name} style={{ width: '100px', height: '100px', objectFit: 'cover' }} />
      <h3>{product.name}</h3>
      <p>${Number(product.price).toFixed(2)}</p>
      <button onClick={handleAdd} style={{ padding: '0.5rem 1rem', cursor: 'pointer', background: '#007bff', color: '#fff', border: 'none', borderRadius: '4px' }}>
        Add to Cart
      </button>
    </div>
  );
};