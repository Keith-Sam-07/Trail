import React from 'react';
import { useCart } from '../services/cart';
import './Cart.css'; // Assuming you have a CSS file for cart styles

const Cart: React.FC = () => {
    const { items, total, removeItem } = useCart();

    return (
        <div className="cart-container">
            <h1>Your Shopping Cart</h1>
            {items.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <div>
                    <ul>
                        {items.map(item => (
                            <li key={item.id} className="cart-item">
                                <img src={item.image} alt={item.title} />
                                <div>
                                    <h2>{item.title}</h2>
                                    <p>Price: ${item.price}</p>
                                    <button onClick={() => removeItem(item.id)}>Remove</button>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <h2>Total: ${total}</h2>
                    <button className="checkout-button">Proceed to Checkout</button>
                </div>
            )}
        </div>
    );
};

export default Cart;