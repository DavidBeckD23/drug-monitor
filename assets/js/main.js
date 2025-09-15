let origin = window.location.origin; // robust base URL for both http/https and ports

$("table").rtResponsiveTables();//for the responsive tables plugin

$("#add_drug").submit(function (event) {//on a submit event on the element with id add_drug
    event.preventDefault();//prevent default submit behaviour

    var unindexed_array = $(this).serializeArray();//grab data from form
    var data = {}

    $.map(unindexed_array, function (n, i) {//assign keys and values from form data
        data[n['name']] = n['value']
    })

    var request = {//use a post API request to create new drug
        "url": `${origin}/api/drugs`,
        "method": "POST",
        "data": data
    }

    $.ajax(request).done(function (response) {
        alert(data.name + " added successfully!");
        window.location.href = "/manage";//redirects to manage after alert is closed
    }).fail(function (xhr) {
        if (xhr.responseJSON && xhr.responseJSON.errors) {
            alert("Error: " + xhr.responseJSON.errors.join(", "));
        } else {
            alert("Error occurred while adding drug!");
        }
    });
})



$("#update_drug").submit(function (event) {// on clicking submit
    event.preventDefault();//prevent default submit behaviour

    //var unindexed_array = $("#update_drug");
    var unindexed_array = $(this).serializeArray();//grab data from form
    var data = {}

    $.map(unindexed_array, function (n, i) {//assign keys and values from form data
        data[n['name']] = n['value']
    })


    var request = {//use a put API request to use data from above to replace what's on database
        "url": `${origin}/api/drugs/${data.id}`,
        "method": "PUT",
        "data": data
    }

    $.ajax(request).done(function (response) {
        alert(data.name + " updated successfully!");
        window.location.href = "/manage";//redirects to manage after alert is closed
    }).fail(function (xhr) {
        if (xhr.responseJSON && xhr.responseJSON.errors) {
            alert("Error: " + xhr.responseJSON.errors.join(", "));
        } else {
            alert("Error occurred while updating drug!");
        }
    });

})

if (window.location.pathname == "/manage") {//since items are listed on manage
    $ondelete = $("table tbody td a.delete"); //select the anchor with class delete
    $ondelete.click(function () {//add click event listener
        let id = $(this).attr("data-id") // pick the value from the data-id

        let request = {//save API request in variable
            "url": `${origin}/api/drugs/${id}`,
            "method": "DELETE"
        }

        if (confirm("Are you sure you want to delete this drug?")) {// bring out confirm box
            $.ajax(request).done(function (response) {// if confirmed, send API request
                alert("Drug deleted successfully!");//show an alert that it's done
                location.reload();//reload the page
            }).fail(function (xhr) {
                alert("Error occurred while deleting drug!");
            });
        }

    })
}

if (window.location.pathname == "/purchase") {
    // Get drugs data from the page; if empty, we'll fetch from API
    let drugs = Array.isArray(window.drugsData) ? window.drugsData : [];
    let drugsLoaded = false;

    $("#drug_days").submit(function (event) {
        event.preventDefault();
        triggerCalculate();
    });

    function clampDays(raw) {
        var n = parseInt(raw);
        if (isNaN(n)) n = 30;
        if (n < 1) n = 1;
        if (n > 365) n = 365;
        return n;
    }

    function triggerCalculate() {
        const days = clampDays($("#days").val());
        $("#days").val(days);
        const pricePerPill = parseFloat($("#price_per_pill").val() || '0') || 0;
        const currency = $("#currency").val() || 'USD';
        ensureDrugsData(function () {
            calculatePurchase(days, drugs, pricePerPill, currency);
        });
        $("#purchase_table").show();
        $("#purchase_summary").show();
    }

    function ensureDrugsData(done) {
        if (drugsLoaded && drugs && drugs.length) {
            return done();
        }
        if (drugs && drugs.length) {
            drugsLoaded = true;
            return done();
        }
        $.getJSON(`${origin}/api/drugs`)
            .done(function (res) {
                if (Array.isArray(res)) {
                    drugs = res;
                    drugsLoaded = true;
                }
            })
            .always(function () {
                done();
            });
    }

    function calculatePurchase(days, drugs, pricePerPill, currency) {
        let totalCards = 0;
        let totalPacks = 0;
        let totalEstimatedCost = 0;

        const tbody = $("#purchase_tbody");
        tbody.empty();

        drugs.forEach((drug, index) => {
            const pillsNeeded = days * drug.perDay;
            const cardsNeeded = Math.ceil(pillsNeeded / drug.card);
            const packsNeeded = Math.ceil(pillsNeeded / drug.pack);

            // Estimate cost using price per pill
            const estimatedCost = pillsNeeded * pricePerPill;

            totalCards += cardsNeeded;
            totalPacks += packsNeeded;
            totalEstimatedCost += estimatedCost;

            const row = `
                <tr>
                    <td><input type="checkbox" class="row-select" checked></td>
                    <td>${index + 1}</td>
                    <td>${drug.name}</td>
                    <td>${drug.perDay}</td>
                    <td>${pillsNeeded}</td>
                    <td>${cardsNeeded}</td>
                    <td>${packsNeeded}</td>
                    <td>${formatMoney(estimatedCost, currency)}</td>
                    <td><input type="number" class="qty-days" value="${days}" min="1" max="365" style="width:90px;"></td>
                    <td><button class="add-to-cart" data-index="${index}">Add</button></td>
                </tr>
            `;
            tbody.append(row);
        });

        // Update summary
        const summaryContent = `
            <div class="summary-item">
                <strong>Total cards needed:</strong> ${totalCards}
            </div>
            <div class="summary-item">
                <strong>Total packs needed:</strong> ${totalPacks}
            </div>
            <div class="summary-item">
                <strong>Total estimated cost:</strong> <span class="money">${formatMoney(totalEstimatedCost, currency)}</span>
            </div>
            <div class="summary-item">
                <strong>Average cost per day:</strong> <span class="money">${formatMoney(Math.round(totalEstimatedCost / days), currency)}</span>
            </div>
        `;

        $("#summary_content").html(summaryContent);
    }

    // Auto-calc on page load
    $(function () {
        triggerCalculate();
    });

    // Recalculate on input change
    $("#days").on("input change", function () {
        triggerCalculate();
    });
    $("#price_per_pill, #currency").on("input change", function () {
        triggerCalculate();
    });

    function formatMoney(value, currency) {
        try {
            if (currency === 'VND') {
                return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 }).format(value);
            }
            return new Intl.NumberFormat(undefined, { style: 'currency', currency: currency }).format(value);
        } catch (e) {
            return value.toLocaleString();
        }
    }

    // Select all handling
    $("#select_all, #thead_select_all").on("change", function () {
        const checked = $(this).is(":checked");
        $(".row-select").prop("checked", checked);
    });

    // Print selected
    $("#print_btn").on("click", function () {
        const rows = $("#purchase_tbody tr");
        rows.show();
        rows.each(function () {
            const isSelected = $(this).find(".row-select").is(":checked");
            if (!isSelected) { $(this).hide(); }
        });
        window.print();
        rows.show();
    });

    // Simple Cart implementation
    const cart = [];

    function addToCart(drug, qtyDays, pricePerPill, currency) {
        const pills = qtyDays * drug.perDay;
        const cards = Math.ceil(pills / drug.card);
        const packs = Math.ceil(pills / drug.pack);
        const subtotal = pills * pricePerPill;
        cart.push({ name: drug.name, qtyDays, pills, cards, packs, subtotal });
        renderCart(currency);
    }

    function renderCart(currency) {
        const tbody = $("#cart_tbody");
        tbody.empty();
        let total = 0;
        cart.forEach((item, i) => {
            total += item.subtotal;
            const row = `
                <tr>
                    <td>${i + 1}</td>
                    <td>${item.name}</td>
                    <td>${item.qtyDays}</td>
                    <td>${item.pills}</td>
                    <td>${item.cards}</td>
                    <td>${item.packs}</td>
                    <td>${formatMoney(item.subtotal, currency)}</td>
                    <td><button class="remove-item" data-index="${i}">Remove</button></td>
                </tr>
            `;
            tbody.append(row);
        });
        $("#cart_items").text(cart.length);
        $("#cart_total").text(formatMoney(total, currency));
        $("#cart_section").toggle(cart.length > 0);
    }

    // Delegated events for dynamic rows
    $(document).on("click", ".add-to-cart", function () {
        const idx = parseInt($(this).attr("data-index"));
        const row = $(this).closest("tr");
        const qtyDays = clampDays(row.find(".qty-days").val());
        const pricePerPill = parseFloat($("#price_per_pill").val() || '0') || 0;
        const currency = $("#currency").val() || 'USD';
        addToCart(drugs[idx], qtyDays, pricePerPill, currency);
    });

    $(document).on("click", ".remove-item", function () {
        const i = parseInt($(this).attr("data-index"));
        const currency = $("#currency").val() || 'USD';
        if (!isNaN(i)) {
            cart.splice(i, 1);
            renderCart(currency);
        }
    });

    $("#print_invoice").on("click", function () {
        window.print();
    });
}
