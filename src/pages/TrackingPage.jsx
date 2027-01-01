import axios from 'axios';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { Header } from '../component/Header';
import { Link } from 'react-router'
import './Tracking.css';
import { Footer } from '../component/Footer';
import dayjs from 'dayjs';

export function TrackingPage({ cart }) {
    const { orderId, productId } = useParams();
    const [order, setOrder] = useState(null);

    useEffect(() => {
        const orderDetailsById = async () => {
            const response = await axios.get(`/api/orders/${orderId}?expand=products`);
            setOrder(response.data);
        };
        orderDetailsById();
    }, [orderId]);

    if (!order) { return null; }

    const trackProduct = order.products.find((orderProduct) => {
        return orderProduct.productId === productId;
    });

    return (
        <>
            <link rel="icon" type="image/svg+xml" href="/images/tracking-favicon.png" />
            <title>Tracking</title>
            <Header cart={cart} />

            <div className="tracking-page">
                <div className="order-tracking">
                    <Link className="back-to-orders-link link-primary" to="/orders">
                        View all orders
                    </Link>

                    <div className="delivery-date">
                        Arriving on {dayjs(trackProduct.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                    </div>

                    <div className="product-info">
                        {trackProduct.product.name}
                    </div>

                    <div className="product-info">
                        Quantity: {trackProduct.quantity}
                    </div>

                    <img className="product-image" src={`${trackProduct.product.image}`} />

                    <div className="progress-labels-container">
                        <div className="progress-label">
                            Preparing
                        </div>
                        <div className="progress-label current-status">
                            Shipped
                        </div>
                        <div className="progress-label">
                            Delivered
                        </div>
                    </div>

                    <div className="progress-bar-container">
                        <div className="progress-bar"></div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
}