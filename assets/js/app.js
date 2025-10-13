
$(document).ready(() => {
    // SIGN IN logic (simple client-side)
    $("#btn-signin").click(() => {
        const user = $("#signin-username").val() || "Guest";
        const pass = $("#signin-password").val() || "";
        // Demo: accept any credentials
        if (!user) { alert("Enter username"); return; }
        // Hide signin, show app
        $("#signin-screen").hide();
        $("#main-nav").show();
        $("#app-content").show();
        $("#current-user").text(user);
        // show home
        $(".page").hide();
        $("#home-page").show();
        $(".nav-link").removeClass("active");
        $(`[data-target="home-page"]`).addClass("active");
    });

    // Logout
    $("#btn-logout").click(() => {
        if (!confirm("Logout?")) return;
        // clear and return to signin
        $("#signin-username").val("");
        $("#signin-password").val("");
        $("#signin-screen").show();
        $("#main-nav").hide();
        $("#app-content").hide();
        $("#current-user").text("");
    });

    // Navbar navigation
    $(".nav-link, .navbar-brand").click(function (e) {
        e.preventDefault();
        $(".nav-link").removeClass("active");
        $(this).addClass("active");
        $(".page").hide();
        const target = $(this).data("target");
        $(`#${target}`).fadeIn(200);

        if (target === 'customer-page') {
            loadCustomerTable();
        }
        if (target === 'item-page') {
            loadItemTable();
        }
        if (target === 'order-page') {
            initializeOrderPage();
        }
    });

    // For accessibility: press Enter in search inputs triggers search
    $("#customer-search-input").keypress(function(e){ if(e.which===13) $("#btn-customer-search").click(); });
    $("#item-search-input").keypress(function(e){ if(e.which===13) $("#btn-item-search").click(); });
    $("#order-search-input").keypress(function(e){ if(e.which===13) $("#btn-order-search").click(); });
});

