import Customer from "../model/Customer.js";
import { generateNextID } from "../model/Util.js";
import { customer_array, searchCustomers, getAllCustomers } from "../db/DB.js";

export function loadCustomerTable(customers = customer_array) {
  $("#customer-table-body").empty();
  customers.forEach((customer, index) => {
    const tr = `
      <tr>
        <td>${customer.id}</td>
        <td>${customer.name}</td>
        <td>${customer.address}</td>
        <td>${parseFloat(customer.salary).toFixed(2)}</td>
        <td>
          <button class="btn btn-warning btn-sm btn-edit-customer" data-index="${index}">Edit</button>
          <button class="btn btn-danger btn-sm btn-delete-customer" data-index="${index}">Delete</button>
        </td>
      </tr>`;
    $("#customer-table-body").append(tr);
  });
}



// open modal
$("#btn-customer-modal-open").click(() => {
    $("#customer-modal-title").text("Add Customer");
    $("#edit-customer-index").val("");
    $("#btn-customer-save").text("Save");
    $("#customer-id").val(generateNextID(customer_array, "C"));
    $("#customer-name,#customer-address,#customer-salary").val("");
    bootstrap.Modal.getOrCreateInstance(document.getElementById("customer-form-modal")).show();
});

$(document).on("click", ".btn-edit-customer", function () {
    const index = $(this).data("index");
    const customer = customer_array[index];
    $("#customer-modal-title").text("Edit Customer");
    $("#customer-id").val(customer.id);
    $("#customer-name").val(customer.name);
    $("#customer-address").val(customer.address);
    $("#customer-salary").val(customer.salary);
    $("#edit-customer-index").val(index);
    $("#btn-customer-save").text("Update");
    bootstrap.Modal.getOrCreateInstance(document.getElementById("customer-form-modal")).show();
});

$(document).on("click", ".btn-delete-customer", function () {
    const index = $(this).data("index");
    if (confirm(`Delete customer ${customer_array[index].id}?`)) {
        customer_array.splice(index, 1);
        loadCustomerTable();
    }
});

// Save/Update
$("#btn-customer-save").click(() => {
    const id = $("#customer-id").val();
    const name = $("#customer-name").val();
    const address = $("#customer-address").val();
    const salary = parseFloat($("#customer-salary").val());

    if (!id || !name || !address || isNaN(salary)) {
        alert("All fields required!");
        return;
    }

    const newCustomer = new Customer(id, name, address, salary);
    const editIndex = $("#edit-customer-index").val();
    if (editIndex === "") {
        customer_array.push(newCustomer);
    } else {
        customer_array[editIndex] = newCustomer;
    }

    loadCustomerTable();
    bootstrap.Modal.getInstance(document.getElementById("customer-form-modal")).hide();
});

// Search & Get All hooks
$("#btn-customer-search").click(() => {
    const q = $("#customer-search-input").val();
    const results = searchCustomers(q);
    loadCustomerTable(results);
});

$("#btn-get-all-customers").click(() => {
    loadCustomerTable(getAllCustomers());
});

// Ensure initial customers are loaded when page is shown
loadCustomerTable();

