import axios from 'axios';
import { useEffect, useState } from 'react'
import { Header } from '../../component/Header';
import './HomePage.css';
import { Footer } from '../../component/Footer';
import { ProductsGrid } from './ProductsGrid';

export function HomePage({ cart, loadCart }) {
    const [products, setProducts] = useState([]);
    useEffect(() => {
        const productsData = async () => {
            const response = await axios.get('/api/products');
            setProducts(response.data);
        }
        productsData();
    }, []);
    return (
        <>
            <link rel="icon" type="image/svg+xml" href="/images/home-favicon.png" />
            <title>Ecommerce Project</title>

            <Header cart={cart} />

            <div className="home-page">
                <ProductsGrid products={products} loadCart={loadCart} />
            </div>

            <Footer />
        </>
    );
}