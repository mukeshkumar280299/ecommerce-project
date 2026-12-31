import dayjs from 'dayjs';
import { formatCents } from '../../utils/money';

export function DeliveryOptions({ deliveryOptions, cartItem }) {
    return (
        <div className="delivery-options">
            <div className="delivery-options-title">
                Choose a delivery option:
            </div>
            {deliveryOptions.map((deliveryOption) => {
                let shippingPrice = 'FREE Shipping';
                if (deliveryOption.priceCents > 0) {
                    shippingPrice = `${formatCents(deliveryOption.priceCents)}`;
                }
                return (
                    <div key={deliveryOption.id} className="delivery-option">
                        <input type="radio"
                            checked={deliveryOption.id === cartItem.deliveryOptionId}
                            className="delivery-option-input"
                            name={`delivery-option-${cartItem.productId}`} />
                        <div>
                            <div className="delivery-option-date">
                                {dayjs(deliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                            </div>
                            <div className="delivery-option-price">
                                {shippingPrice}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}