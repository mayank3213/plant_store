import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Header() {
  const totalItems = useSelector(state =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '10px 30px',
      background: '#f1f1f1',
      borderBottom: '1px solid #ccc'
    }}>
      
      <div>
        <Link to="/" style={{ marginRight: '15px' }}>Home</Link>
        <Link to="/products" style={{ marginRight: '15px' }}>Products</Link>
        <Link to="/cart">Cart</Link>
      </div>

      <div>
        <Link to="/cart">🛒 {totalItems}</Link>
      </div>
    </header>
  );
}

export default Header;
