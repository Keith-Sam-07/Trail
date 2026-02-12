import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import './styles/main.css';

const Home: React.FC = () => {
    const featuredProducts = [
        // Sample product data
        { id: 1, title: 'Handmade Tote Bag', price: 45.00, image: 'path/to/image1.jpg' },
        { id: 2, title: 'Leather Crossbody Bag', price: 75.00, image: 'path/to/image2.jpg' },
        { id: 3, title: 'Canvas Backpack', price: 60.00, image: 'path/to/image3.jpg' },
    ];

    return (
        <div className="home">
            <Header />
            <main>
                <h1>Welcome to House of Abyrsa</h1>
                <section className="featured-products">
                    <h2>Featured Products</h2>
                    <div className="product-grid">
                        {featuredProducts.map(product => (
                            <ProductCard key={product.id} title={product.title} price={product.price} image={product.image} />
                        ))}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default Home;