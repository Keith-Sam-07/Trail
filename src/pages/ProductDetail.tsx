import React from 'react';
import { useParams } from 'react-router-dom';
import './ProductDetail.css'; // Assuming you will create a CSS file for specific styles

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = React.useState(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);

    React.useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await fetch(`/api/products/${id}`); // Adjust the API endpoint as needed
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();
                setProduct(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="product-detail">
            {product && (
                <>
                    <h1>{product.title}</h1>
                    <img src={product.imageUrl} alt={product.title} />
                    <p>{product.description}</p>
                    <p>Price: ${product.price}</p>
                    <button>Add to Cart</button>
                </>
            )}
        </div>
    );
};

export default ProductDetail;