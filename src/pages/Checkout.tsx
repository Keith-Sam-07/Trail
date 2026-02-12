import React from 'react';

const Checkout: React.FC = () => {
    const handleCheckout = () => {
        // Logic for handling checkout process
    };

    return (
        <div className="checkout">
            <h1>Checkout</h1>
            <form onSubmit={handleCheckout}>
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" required />
                </div>
                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" required />
                </div>
                <div className="form-group">
                    <label htmlFor="address">Shipping Address</label>
                    <input type="text" id="address" required />
                </div>
                <div className="form-group">
                    <label htmlFor="payment">Payment Information</label>
                    <input type="text" id="payment" required />
                </div>
                <button type="submit">Complete Purchase</button>
            </form>
        </div>
    );
};

export default Checkout;