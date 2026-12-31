import { OrdersGridDetails } from './OrdersGridDetails';
import { OrdersHeader } from './OrdersHeader';

export function OrdersGrid({ orders }) {
    return (
        <div className="orders-grid">
            {orders.map((order) => {
                return (
                    <div key={order.id} className="order-container">
                        <OrdersHeader order={order} />
                        <OrdersGridDetails order={order} />
                    </div>
                );
            })}
        </div>
    );
}