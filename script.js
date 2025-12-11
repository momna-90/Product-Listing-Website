const products = [
    {
        title: "Wireless Headphones",
        owner: "Alice",
        price: 45,
        img: "https://wearteck.pk/wp-content/uploads/2025/05/1-700x700.jpeg"
    },
    {
        title: "Smart Watch",
        owner: "Bob",
        price: 120,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7cIzwg2foVPqAXiQb8DqGRICfH-XseylHSA&s"
    },
    {
        title: "Gaming Mouse",
        owner: "Sara",
        price: 35,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSK99Lt1fvYmzOIk6SqX8biiO40hxXSPF8naw&s"
    },
    {
        title: "Bluetooth Speaker",
        owner: "Bob",
        price: 75,
        img: "https://static-01.daraz.pk/p/9ac92d508ed4b33092d04ba2662702c4.jpg"
    }
];

let index = 0;

// DISPLAY PRODUCT FUNCTION
function showProduct() {
    const p = products[index];

    document.getElementById("productImg").src = p.img;
    document.getElementById("productTitle").innerText = p.title;
    document.getElementById("productOwner").innerText = "Owner: " + p.owner;
    document.getElementById("productPrice").innerText = "Price: $" + p.price;
}

// NEXT BUTTON
function nextProduct() {
    index = (index + 1) % products.length;
    showProduct();
}

// PREVIOUS BUTTON
function prevProduct() {
    index = (index - 1 + products.length) % products.length;
    showProduct();
}

// FILTERS
document.getElementById("ownerFilter").addEventListener("change", filterProducts);
document.getElementById("priceFilter").addEventListener("change", filterProducts);

function filterProducts() {
    const ownerValue = document.getElementById("ownerFilter").value;
    const priceValue = document.getElementById("priceFilter").value;

    let filtered = products;

    if (ownerValue !== "all") {
        filtered = filtered.filter(p => p.owner === ownerValue);
    }

    if (priceValue === "low") {
        filtered = filtered.filter(p => p.price < 50);
    } else if (priceValue === "mid") {
        filtered = filtered.filter(p => p.price >= 50 && p.price <= 100);
    } else if (priceValue === "high") {
        filtered = filtered.filter(p => p.price > 100);
    }

    if (filtered.length === 0) {
        document.getElementById("productTitle").innerText = "No Products Found";
        document.getElementById("productOwner").innerText = "";
        document.getElementById("productPrice").innerText = "";
        document.getElementById("productImg").src = "";
        return;
    }

    // reset index for new filtered list
    productsToShow = filtered;
    index = 0;

    products.length = 0;
    filtered.forEach(p => products.push(p));

    showProduct();
}

// initial load
showProduct();
