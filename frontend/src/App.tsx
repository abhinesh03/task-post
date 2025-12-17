import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from './store';
import { fetchProducts } from './store/productsSlice';
import { ProductCard } from './components/ProductCard';
import { Cart } from './components/Cart';

function App() {
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      <h1>My Shop</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        {/* Product List Section */}
        <div>
          <h2>Products</h2>
          {status === 'loading' && <p>Loading products...</p>}
          {status === 'failed' && <p style={{ color: 'red' }}>Error loading products.</p>}
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        {/* Cart Section */}
        <div>
          <Cart />
        </div>
      </div>
    </div>
  );
}

export default App;