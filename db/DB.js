// importing model classes
import Customer from "../model/Customer.js";
import Item from "../model/Item.js";
import Order from "../model/Order.js";
import OrderDetails from "../model/OrderDetails.js";
import { generateNextID } from "../model/Util.js";

// In-memory data arrays (like tables)
let customer_array = [];
let item_array = [];
let order_array = [];
let order_cart = [];

// Seed sample customers
customer_array.push(new Customer("C001", "Kasun Silva", "Galle", 45000));
customer_array.push(new Customer("C002", "Sahan Perera", "Colombo", 47000));
customer_array.push(new Customer("C003", "Malitha Fernando", "Panadura", 10000));
customer_array.push(new Customer("C004", "Nimal Jayasuriya", "Matara", 32000));

// Seed sample items
item_array.push(new Item("P001", "Sugar 1Kg", 150.00, 150));
item_array.push(new Item("P002", "Keerisamba 5Kg", 525.00, 200));
item_array.push(new Item("P003", "Keerisamba 10Kg", 995.00, 38));
item_array.push(new Item("P004", "Coconut Oil 1L", 1200.00, 50));

// Seed sample orders
order_array.push(new Order(
  "D001",
  "2025-10-10",
  "C001",
  300.00,
  0,
  300.00,
  300.00,
  0,
  [ new OrderDetails("P001", "Sugar 1Kg", 150, 2, 300) ]
));

order_array.push(new Order(
  "D002",
  "2025-10-11",
  "C002",
  1120.00,
  0,
  1120.00,
  1200.00,
  80.00,
  [ new OrderDetails("P004", "Coconut Oil 1L", 1200, 1, 1200) ]
));

/* ------------------------------
   Customer APIs
--------------------------------*/
const getCustomerByID = (id) => customer_array.find(c => c.id === id);

const searchCustomers = (query) => {
  if (!query) return [...customer_array];
  const q = query.toLowerCase();
  return customer_array.filter(c =>
    c.id.toLowerCase().includes(q) ||
    c.name.toLowerCase().includes(q)
  );
};

const getAllCustomers = () => [...customer_array];

/* ------------------------------
   Item APIs
--------------------------------*/
const getItemByCode = (code) => item_array.find(i => i.code === code);

const searchItems = (query) => {
  if (!query) return [...item_array];
  const q = query.toLowerCase();
  return item_array.filter(i =>
    i.code.toLowerCase().includes(q) ||
    i.name.toLowerCase().includes(q)
  );
};

const getAllItems = () => [...item_array];

/* ------------------------------
   Order APIs
--------------------------------*/
const searchOrders = (query) => {
  if (!query) return [...order_array];
  const q = query.toLowerCase();
  return order_array.filter(o =>
    o.orderId.toLowerCase().includes(q) ||
    o.customerId.toLowerCase().includes(q)
  );
};

const getAllOrders = () => [...order_array];

/* ------------------------------
    Exports
--------------------------------*/
export {
  customer_array, item_array, order_array, order_cart,
  getCustomerByID, searchCustomers, getAllCustomers,
  getItemByCode, searchItems, getAllItems,
  searchOrders, getAllOrders,
  generateNextID
};
