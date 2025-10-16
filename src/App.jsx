import { useState } from 'react';
import './App.css';

const products = [
  { id: 1, name: 'Notebook', price: 50, category: 'Stationery' },
  { id: 2, name: 'Pen', price: 210, category: 'Stationery' },
  { id: 3, name: 'Backpack', price: 1000, category: 'Bags' },
  { id: 4, name: 'Laptop Bag', price: 2000, category: 'Bags' },
  { id: 5, name: 'Smartphone', price: 50000, category: 'Electronics' },
  { id: 6, name: 'Headphones', price: 1500, category: 'Electronics' },
];

const categories = ['All', 'Stationery', 'Bags', 'Electronics'];

function ProductList() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = products.filter(product => {
    if (selectedCategory === 'All') {
      return true;
    }
    return product.category === selectedCategory;
  });

  return (
    <>
      <h1>Product List</h1>
      <div>
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            style={{
              fontWeight: selectedCategory === category ? 'bold' : 'normal',
              margin: '5px',
            }}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {filteredProducts.map(product => (
          <div className="product-box" key={product.id}>
            <h2>{product.name}</h2>
            <p>Price: {product.price} Rs</p>
            <p>Category: {product.category}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default ProductList;
