// ==============================
// Imports
// ==============================
import Order from "../model/Order.js";
import OrderDetails from "../model/OrderDetails.js";
import { generateNextID } from "../model/Util.js";
import {
  customer_array,
  item_array,
  order_array,
  getCustomerByID,
  getItemByCode,
  searchOrders,
  getAllOrders
} from "../db/DB.js";
import { loadItemTable } from "./ItemController.js";

// ==============================
//  Global variables
// ==============================
let currentOrderDetails = []; // Declare here to avoid ReferenceError

// ==============================
//  Initialize Order Page
// ==============================
export function initializeOrderPage() {
  $("#orderId").val(generateNextID(order_array, "D"));
  $("#orderDate").val(new Date().toISOString().slice(0, 10));

  // Load customers
  $("#orderCustomer").empty().append('<option selected disabled>Select Customer</option>');
  customer_array.forEach(c =>
    $("#orderCustomer").append(`<option value="${c.id}">${c.id} - ${c.name}</option>`)
  );

  // Load items
  $("#orderItem").empty().append('<option selected disabled>Select Item</option>');
  item_array.forEach(i =>
    $("#orderItem").append(`<option value="${i.code}">${i.code} - ${i.name}</option>`)
  );

  // Clear cart
  currentOrderDetails = [];
  loadCartTable();
  renderOrdersTable([]);
}

// ==============================
//  Customer selection
// ==============================
$("#orderCustomer").change(function () {
  const c = getCustomerByID($(this).val());
  if (c) $("#order-customer-name").val(c.name);
  updateOrderTotals();
});

// ==============================
//  Item selection
// ==============================
$("#orderItem").change(function () {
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

// ==============================
//  Add to Cart
// ==============================
$("#btn-add-to-cart").click(() => {
  const code = $("#orderItem").val();
  const qty = parseInt($("#order-qty").val());
  const item = getItemByCode(code);

  if (!item) return alert("Please select an item");
  if (isNaN(qty) || qty <= 0) return alert("Invalid quantity");
  if (qty > item.quantity) return alert("Not enough stock");

  const total = item.price * qty;
  const existing = currentOrderDetails.find(d => d.itemCode === code);

  if (existing) {
    existing.qty += qty;
    existing.total += total;
  } else {
    currentOrderDetails.push(new OrderDetails(code, item.name, item.price, qty, total));
  }

  loadCartTable();
});

// ==============================
//  Load Cart Table
// ==============================
const loadCartTable = () => {
  $("#order-cart-body").empty();
  currentOrderDetails.forEach((d, idx) => {
    const row = `
      <tr>
        <td>${d.itemCode}</td>
        <td>${d.itemName}</td>
        <td>${d.unitPrice.toFixed(2)}</td>
        <td>${d.qty}</td>
        <td>${d.total.toFixed(2)}</td>
        <td>
          <button class="btn btn-sm btn-danger btn-remove-cart" data-index="${idx}">
            Remove
          </button>
        </td>
      </tr>`;
    $("#order-cart-body").append(row);
  });
  updateOrderTotals();
};

// Remove from cart
$(document).on("click", ".btn-remove-cart", function () {
  const idx = $(this).data("index");
  currentOrderDetails.splice(idx, 1);
  loadCartTable();
});

// ==============================
//  Totals calculation
// ==============================
const updateOrderTotals = () => {
  const subTotal = currentOrderDetails.reduce((s, d) => s + d.total, 0);
  const discount = parseFloat($("#order-discount").val()) || 0;
  const total = subTotal - (subTotal * discount) / 100;
  const cash = parseFloat($("#order-cash").val()) || 0;
  const balance = cash - total;

  $("#final-sub-total").text(subTotal.toFixed(2));
  $("#final-total").text(total.toFixed(2));
  $("#order-balance").val(balance.toFixed(2));
};

$("#order-discount,#order-cash").on("input", updateOrderTotals);

// ==============================
//  Place Order
// ==============================
$("#btn-purchase-order").click(() => {
  const orderId = $("#orderId").val();
  const date = $("#orderDate").val();
  const customerId = $("#orderCustomer").val();
  const subTotal = parseFloat($("#final-sub-total").text()) || 0;
  const discount = parseFloat($("#order-discount").val()) || 0;
  const total = parseFloat($("#final-total").text()) || 0;
  const cash = parseFloat($("#order-cash").val()) || 0;
  const balance = parseFloat($("#order-balance").val()) || 0;

  if (!customerId) return alert("Please select a customer");
  if (currentOrderDetails.length === 0) return alert("Cart is empty");
  if (isNaN(cash) || cash < total) return alert("Insufficient cash");

  const newOrder = new Order(orderId, date, customerId, subTotal, discount, total, cash, balance, [...currentOrderDetails]);
  order_array.push(newOrder);

  // Update stock
  currentOrderDetails.forEach(d => {
    const item = getItemByCode(d.itemCode);
    if (item) item.quantity -= d.qty;
  });

  alert(`Order ${orderId} placed successfully!`);
  initializeOrderPage();
  loadItemTable();
});

// ==============================
//  Order search / get all
// ==============================
$("#btn-order-search").click(() => {
  const q = $("#order-search-input").val();
  const results = searchOrders(q);
  renderOrdersTable(results);
});

$("#btn-get-all-orders").click(() => {
  renderOrdersTable(getAllOrders());
});

// ==============================
//  Render orders table
// ==============================
const renderOrdersTable = (orders = []) => {
  $("#orders-table-body").empty();
  orders.forEach(o => {
    const tr = `
      <tr>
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

// ==============================
//  Initialize on load
// ==============================
initializeOrderPage();
