// Shared in-memory "database" for demo (customers, items, orders)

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
  [ new OrderDetail("P001", "Sugar 1Kg", 150, 2, 300) ]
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
  [ new OrderDetail("P004", "Coconut Oil 1L", 1200, 1, 1200) ]
));

// Helpers
const generateNextID = (array, prefix) => {
    if (!array || array.length === 0) return prefix + "001";
    const last = array[array.length - 1];
    let lastID = last.id || last.code || last.orderId || last.orderId;
    if (!lastID) {
        // fallback: parse last element properties
        lastID = Object.values(last).find(v => typeof v === 'string' && v.startsWith(prefix)) || (prefix + "000");
    }
    const number = parseInt(lastID.substring(prefix.length)) + 1;
    return prefix + number.toString().padStart(3, '0');
};

const getCustomerByID = (id) => customer_array.find(c => c.id === id);
const getItemByCode = (code) => item_array.find(i => i.code === code);

const searchCustomers = (query) => {
    if (!query) return [...customer_array];
    const q = (""+query).toLowerCase();
    return customer_array.filter(c => (c.id && c.id.toLowerCase().includes(q)) || (c.name && c.name.toLowerCase().includes(q)));
};

const getAllCustomers = () => [...customer_array];

const searchItems = (query) => {
    if (!query) return [...item_array];
    const q = (""+query).toLowerCase();
    return item_array.filter(i => (i.code && i.code.toLowerCase().includes(q)) || (i.name && i.name.toLowerCase().includes(q)));
};

const getAllItems = () => [...item_array];

const searchOrders = (query) => {
    if (!query) return [...order_array];
    const q = (""+query).toLowerCase();
    return order_array.filter(o => (o.orderId && o.orderId.toLowerCase().includes(q)) || (o.customerId && o.customerId.toLowerCase().includes(q)));
};

const getAllOrders = () => [...order_array];

