class Order {
    constructor(orderId, date, customerId, subTotal, discount, total, cash, balance, orderDetails = []) {
        this.orderId = orderId;
        this.date = date;
        this.customerId = customerId;
        this.subTotal = subTotal;
        this.discount = discount;
        this.total = total;
        this.cash = cash;
        this.balance = balance;
        this.orderDetails = orderDetails;
    }
}

