import { loadCustomerTable } from "../../controller/CustomerController.js";
import { loadItemTable } from "../../controller/ItemController.js";
import { initializeOrderPage } from "../../controller/OrderController.js";


$(document).ready(() => {
    // SIGN-IN logic
    $("#btn-signin").click(() => {
        const username = $("#signin-username").val().trim();
        const password = $("#signin-password").val().trim();

        // Simple validation
        if (!username || !password) {
            alert("Please enter both username and password.");
            return;
        }

        // Only allow: akila / akila123
        if (username === "akila" && password === "akila123") {
            // Hide sign-in screen
            $("#signin-screen").hide();
            $("#main-nav").show();
            $("#app-content").show();
            $("#current-user").text(username);

            // Show home page by default
            $(".page").hide();
            $("#home-page").show();

            $(".nav-link").removeClass("active");
            $(`[data-target="home-page"]`).addClass("active");
        } else {
            // Invalid credentials
            alert("Invalid username or password. Try again!");
        }
    });

    // LOGOUT logic
    $("#btn-logout").click(() => {
        if (!confirm("Are you sure you want to log out?")) return;

        // Clear inputs and return to sign-in
        $("#signin-username").val("");
        $("#signin-password").val("");
        $("#signin-screen").show();
        $("#main-nav").hide();
        $("#app-content").hide();
        $("#current-user").text("");
    });

    // NAVBAR navigation
    $(".nav-link, .navbar-brand").click(function (e) {
        e.preventDefault();

        $(".nav-link").removeClass("active");
        $(this).addClass("active");

        $(".page").hide();
        const target = $(this).data("target");
        $(`#${target}`).fadeIn(200);

        // Load specific controller logic
        if (target === 'customer-page') loadCustomerTable();
        if (target === 'item-page') loadItemTable();
        if (target === 'order-page') initializeOrderPage();
    });

    // ENTER key triggers search for accessibility
    $("#customer-search-input").keypress(function (e) {
        if (e.which === 13) $("#btn-customer-search").click();
    });
    $("#item-search-input").keypress(function (e) {
        if (e.which === 13) $("#btn-item-search").click();
    });
    $("#order-search-input").keypress(function (e) {
        if (e.which === 13) $("#btn-order-search").click();
    });
});
