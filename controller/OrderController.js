import Order from "../model/Order.js";
import OrderDetail from "../model/OrderDetail.js";
import { generateNextID } from "../model/Util.js";
import { customer_array, item_array, order_array, getCustomerByID, getItemByCode, searchOrders, getAllOrders } from "../db/DB.js";
import { loadItemTable } from "./ItemController.js";

export function initializeOrderPage() {
  $("#orderId").val(generateNextID(order_array, "D"));
  $("#orderDate").val(new Date().toISOString().slice(0,10));

  $("#orderCustomer").empty().append('<option selected disabled>Select Customer</option>');
  customer_array.forEach(c => $("#orderCustomer").append(`<option value="${c.id}">${c.id} - ${c.name}</option>`));

  $("#orderItem").empty().append('<option selected disabled>Select Item</option>');
  item_array.forEach(i => $("#orderItem").append(`<option value="${i.code}">${i.code} - ${i.name}</option>`));

  currentOrderDetails = [];
  loadCartTable();
  renderOrdersTable([]);
}


// When customer selected fill name
$("#orderCustomer").change(function() {
    const c = getCustomerByID($(this).val());
    if (c) $("#order-customer-name").val(c.name);
    updateOrderTotals();
});

// When item selected fill details
$("#orderItem").change(function() {
    const i = getItemByCode($(this).val());
    if (i) {
        $("#order-item-name").val(i.name);
        $("#order-unit-price").val(i.price.toFixed(2));
        $("#order-available-qty").val(i.quantity);
        $("#order-qty").attr("max", i.quantity);
    } else {
        $("#order-item-name,#order-unit-price,#order-available-qty").val("");
    }
});

// Add to cart
$("#btn-add-to-cart").click(() => {
    const code = $("#orderItem").val();
    const qty = parseInt($("#order-qty").val());
    const item = getItemByCode(code);
    if (!item) return alert("Select item");
    if (isNaN(qty) || qty <= 0) return alert("Invalid qty");
    if (qty > item.quantity) return alert("Not enough stock");

    const total = item.price * qty;
    const existing = currentOrderDetails.find(d => d.itemCode === code);
    if (existing) {
        existing.qty += qty;
        existing.total += total;
    } else {
        currentOrderDetails.push(new OrderDetail(code, item.name, item.price, qty, total));
    }
    loadCartTable();
});

// Load cart to table
const loadCartTable = () => {
    $("#order-cart-body").empty();
    currentOrderDetails.forEach((d, idx) => {
        const row = `<tr>
            <td>${d.itemCode}</td>
            <td>${d.itemName}</td>
            <td>${d.unitPrice.toFixed(2)}</td>
            <td>${d.qty}</td>
            <td>${d.total.toFixed(2)}</td>
            <td><button class="btn btn-sm btn-danger btn-remove-cart" data-index="${idx}">Remove</button></td>
        </tr>`;
        $("#order-cart-body").append(row);
    });
    updateOrderTotals();
};

$(document).on("click", ".btn-remove-cart", function(){
    const idx = $(this).data("index");
    currentOrderDetails.splice(idx,1);
    loadCartTable();
});

const updateOrderTotals = () => {
    const subTotal = currentOrderDetails.reduce((s,d) => s + d.total, 0);
    const discount = parseFloat($("#order-discount").val()) || 0;
    const total = subTotal - (subTotal * discount / 100);
    const cash = parseFloat($("#order-cash").val()) || 0;
    const balance = cash - total;

    $("#final-sub-total").text(subTotal.toFixed(2));
    $("#final-total").text(total.toFixed(2));
    $("#order-balance").val(balance.toFixed(2));
};

$("#order-discount,#order-cash").on("input", updateOrderTotals);

// Purchase
$("#btn-purchase-order").click(() => {
    const orderId = $("#orderId").val();
    const date = $("#orderDate").val();
    const customerId = $("#orderCustomer").val();
    const subTotal = parseFloat($("#final-sub-total").text()) || 0;
    const discount = parseFloat($("#order-discount").val()) || 0;
    const total = parseFloat($("#final-total").text()) || 0;
    const cash = parseFloat($("#order-cash").val()) || 0;
    const balance = parseFloat($("#order-balance").val()) || 0;

    if (!customerId) return alert("Select customer");
    if (currentOrderDetails.length === 0) return alert("Cart is empty");
    if (isNaN(cash) || cash < total) return alert("Insufficient cash");

    const newOrder = new Order(orderId, date, customerId, subTotal, discount, total, cash, balance, [...currentOrderDetails]);
    order_array.push(newOrder);

    // update stock
    currentOrderDetails.forEach(d => {
        const item = getItemByCode(d.itemCode);
        if (item) item.quantity -= d.qty;
    });

    alert(`Order ${orderId} placed`);
    initializeOrderPage();
    loadItemTable();
});

// Search orders & get all
$("#btn-order-search").click(() => {
    const q = $("#order-search-input").val();
    const results = searchOrders(q);
    renderOrdersTable(results);
});

$("#btn-get-all-orders").click(() => {
    renderOrdersTable(getAllOrders());
});

const renderOrdersTable = (orders = []) => {
    $("#orders-table-body").empty();
    orders.forEach(o => {
        const tr = `<tr>
            <td>${o.orderId}</td>
            <td>${o.date}</td>
            <td>${o.customerId}</td>
            <td>${o.subTotal.toFixed(2)}</td>
            <td>${o.discount.toFixed(2)}</td>
            <td>${o.total.toFixed(2)}</td>
        </tr>`;
        $("#orders-table-body").append(tr);
    });
};

// Initialize on load
initializeOrderPage();

