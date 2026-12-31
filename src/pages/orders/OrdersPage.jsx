import axios from 'axios';
import { useState, useEffect } from 'react';
import './OrdersPage.css';
import { Header } from '../../component/Header';
import { Footer } from '../../component/Footer';
import { OrdersGrid } from './OrdersGrid';



export function OrdersPage({ cart }) {
    const [orders, setOrders] = useState([]);
    useEffect(() => {
        const getOrdersList = async () => {
            const response = await axios.get('/api/orders?expand=products');
            setOrders(response.data);
        }
        getOrdersList();
    }, [])
    return (
        <>
            <link rel="icon" type="image/svg+xml" href="/images/orders-favicon.png" />
            <title>Orders</title>
            <Header cart={cart} />

            <div className="orders-page">
                <div className="page-title">Your Orders</div>
                <OrdersGrid orders={orders} />
            </div>

            <Footer />
        </>
    );
}