import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { increase, decrease, remove } from '../redux/cartSlice';
import { Link } from 'react-router-dom';

function Cart() {
  const items = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div>
      <h2>Your Cart</h2>
      {items.map(item => (
        <div key={item.id} style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
          <img src={item.image} alt={item.name} width="80" />
          <div>
            <h4>{item.name}</h4>
            <p>${item.price} x {item.quantity}</p>
            <button onClick={() => dispatch(increase(item.id))}>+</button>
            <button onClick={() => dispatch(decrease(item.id))}>-</button>
            <button onClick={() => dispatch(remove(item.id))}>Delete</button>
          </div>
        </div>
      ))}
      <h3>Total Items: {items.reduce((sum, i) => sum + i.quantity, 0)}</h3>
      <h3>Total Cost: ${total}</h3>

      <button onClick={() => alert('Coming Soon')}>Checkout</button>
      <br /><br />
      <Link to="/products"><button>Continue Shopping</button></Link>
    </div>
  );
}

export default Cart;
