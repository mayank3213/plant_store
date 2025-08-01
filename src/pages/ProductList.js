import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

const plants = [
  { id: 1, name: 'Snake Plant', price: 10, image: '/assets/snake.jpg', category: 'Indoor' },
  { id: 2, name: 'Aloe Vera', price: 15, image: '/assets/aloe.jpg', category: 'Medicinal' },
  { id: 3, name: 'Fern', price: 12, image: '/assets/fern.jpg', category: 'Outdoor' },
  { id: 4, name: 'Cactus', price: 8, image: '/assets/cactus.jpg', category: 'Succulent' },
  { id: 5, name: 'Peace Lily', price: 20, image: '/assets/lily.jpg', category: 'Indoor' },
  { id: 6, name: 'Money Plant', price: 18, image: '/assets/money.jpg', category: 'Indoor' }
];

const categories = ['Indoor', 'Outdoor', 'Succulent'];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const isInCart = id => cartItems.find(item => item.id === id);

  return (
    <div>
      <h2>Our Plants</h2>

      {categories.map(cat => (
        <div key={cat}>
          <h3>{cat}</h3>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            {plants.filter(p => p.category === cat).map(plant => (
              <div key={plant.id} style={{ border: '1px solid #ccc', padding: '10px' }}>
                <img src={plant.image} alt={plant.name} width="100" />
                <h4>{plant.name}</h4>
                <p>${plant.price}</p>
                <button
                  disabled={isInCart(plant.id)}
                  onClick={() => dispatch(addToCart(plant))}
                >
                  {isInCart(plant.id) ? 'Added' : 'Add to Cart'}
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
