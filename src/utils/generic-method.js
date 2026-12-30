export function totalQuantiy(items) {
    let totalQuantity = 0;
    items.forEach((item) => {
        totalQuantity += item.quantity;
    })
    return totalQuantity;
}