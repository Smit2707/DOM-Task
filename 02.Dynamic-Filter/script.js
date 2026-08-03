const searchInput = document.getElementById("searchInput");
const productList = document.getElementById("productList");

const products = [
    {
        name: "iPhone 15",
        category: "Mobile"
    },
    {
        name: "Samsung Galaxy",
        category: "Mobile"
    },
    {
        name: "MacBook Air",
        category: "Laptop"
    },
    {
        name: "Dell XPS",
        category: "Laptop"
    },
    {
        name: "Sony Headphones",
        category: "Accessories"
    },
    {
        name: "Apple Watch",
        category: "Wearable"
    }
];

renderProducts(products);

searchInput.addEventListener("input", function () {

    const searchValue = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(function (product) {

        return (
            product.name.toLowerCase().includes(searchValue) ||
            product.category.toLowerCase().includes(searchValue)
        );

    });

    renderProducts(filteredProducts);

});

function renderProducts(productArray) {

    productList.innerHTML = "";

    productArray.forEach(function (product) {

        const card = document.createElement("div");

        card.className = "border rounded-xl p-4 shadow";

        card.innerHTML = `
            <h2 class="text-xl font-bold">${product.name}</h2>
            <p class="text-gray-600">${product.category}</p>
        `;

        productList.appendChild(card);

    });

}