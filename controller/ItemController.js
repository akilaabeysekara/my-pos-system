import Item from "../model/Item.js";
import { generateNextID } from "../model/Util.js";
import { item_array, searchItems, getAllItems } from "../db/DB.js";

export function loadItemTable(items = item_array) {
  $("#item-table-body").empty();
  items.forEach((item, index) => {
    const tr = `
      <tr>
        <td>${item.code}</td>
        <td>${item.name}</td>
        <td>${parseFloat(item.price).toFixed(2)}</td>
        <td>${item.quantity}</td>
        <td>
          <button class="btn btn-warning btn-sm btn-edit-item" data-index="${index}">Edit</button>
          <button class="btn btn-danger btn-sm btn-delete-item" data-index="${index}">Delete</button>
        </td>
      </tr>`;
    $("#item-table-body").append(tr);
  });
}



// Open Add Item modal
$("#btn-item-modal-open").click(() => {
    $("#item-modal-title").text("Add Item");
    $("#edit-item-index").val("");
    $("#btn-item-save").text("Save");
    $("#item-code").val(generateNextID(item_array, "P"));
    $("#item-name,#item-price,#item-qty").val("");
    bootstrap.Modal.getOrCreateInstance(document.getElementById("item-form-modal")).show();
});

$(document).on("click", ".btn-edit-item", function () {
    const index = $(this).data("index");
    const item = item_array[index];
    $("#item-modal-title").text("Edit Item");
    $("#item-code").val(item.code);
    $("#item-name").val(item.name);
    $("#item-price").val(item.price);
    $("#item-qty").val(item.quantity);
    $("#edit-item-index").val(index);
    $("#btn-item-save").text("Update");
    bootstrap.Modal.getOrCreateInstance(document.getElementById("item-form-modal")).show();
});

$(document).on("click", ".btn-delete-item", function () {
    const index = $(this).data("index");
    if (confirm(`Delete item ${item_array[index].code}?`)) {
        item_array.splice(index, 1);
        loadItemTable();
    }
});

$("#btn-item-save").click(() => {
    const code = $("#item-code").val();
    const name = $("#item-name").val();
    const price = parseFloat($("#item-price").val());
    const qty = parseInt($("#item-qty").val());

    if (!code || !name || isNaN(price) || isNaN(qty)) {
        alert("All fields are required!");
        return;
    }

    const newItem = new Item(code, name, price, qty);
    const editIndex = $("#edit-item-index").val();
    if (editIndex === "") {
        item_array.push(newItem);
    } else {
        item_array[editIndex] = newItem;
    }

    loadItemTable();
    bootstrap.Modal.getInstance(document.getElementById("item-form-modal")).hide();
});

// Search & Get All
$("#btn-item-search").click(() => {
    const q = $("#item-search-input").val();
    const results = searchItems(q);
    loadItemTable(results);
});

$("#btn-get-all-items").click(() => {
    loadItemTable(getAllItems());
});

// Ensure initial items are loaded when page is shown
loadItemTable();

