import React from 'react';
import ProductCard from '../components/ProductCard';
import { useEffect, useState } from 'react';
import { fetchProducts } from '../services/api';

const Products: React.FC = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const getProducts = async () => {
            const productList = await fetchProducts();
            setProducts(productList);
        };

        getProducts();
    }, []);

    return (
        <div className="products-page">
            <h1>Our Handmade Bags</h1>
            <div className="products-list">
                {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default Products;