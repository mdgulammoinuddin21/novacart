
//search functionality
dom.searchInput.addEventListener("input", () => {

    debouncedFunction();

});

dom.categoryFilter.addEventListener("change", () => {
    filterProducts();
});

dom.sortFilter.addEventListener("change", () => {
    filterProducts();
});

function debounce(fn, delay) {
    let timerId;

    return function(...args) {
        let context = this;
        clearTimeout(timerId);

        timerId = setTimeout(() => {
            fn.apply(context, args);
        }, delay);
    };
}

const debouncedFunction = debounce(filterProducts, 300);

function filterProducts() {
    const searchText = dom.searchInput.value.toLowerCase().trim();
    const selectedCategory = dom.categoryFilter.value;
    const selectedSort = dom.sortFilter.value;

    const filteredProducts = products.filter((product) => {
        const matchesSearch = (
            product.title?.toLowerCase().includes(searchText) ||
            product.brand?.toLowerCase().includes(searchText) ||
            product.category?.toLowerCase().includes(searchText)
        );

        const matchesCategory = (
            selectedCategory === "All" ||
            product.category?.toLowerCase() === selectedCategory.toLowerCase()
        );

        return matchesSearch && matchesCategory;
    });

    if(selectedSort === "low-high") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }
    else if(selectedSort === "high-low") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    renderProducts(filteredProducts);
}

function deleteProduct(id) {
    products = products.filter((product) => product.id !== id);

    renderProducts();
}

function addCategories() {
    const selectedCategory = dom.categoryFilter.value;

    dom.categoryFilter.innerHTML = "";

    for (const category of categories) {
        dom.categoryFilter.append(createCategoryItem(category));
    }

    const categoryExists = [...dom.categoryFilter.options].some(
        option => option.value === selectedCategory
    );

    dom.categoryFilter.value = categoryExists
    ? selectedCategory
    : "All";
}


function renderCart() {

    if(cart.length === 0) {
        dom.emptyCart.style.display = "flex";
        dom.cartItems.style.display = "none";
    } else {

        dom.emptyCart.style.display = "none";
        dom.cartItems.style.display = "block";

        dom.cartItems.innerHTML = "";
        cartItems = [];

        for(const cartProduct of cart) {
            cartItems.push(createCartItem(cartProduct));
        }

        dom.cartItems.append(...cartItems);
    }
}


function renderProducts(productList = products) {
    dom.productGrid.innerHTML = "";
    categories.clear();
    categories.add("All");

    for(const product of products) {
        categories.add(product.category);
    }

    for(const product of productList) {
        dom.productGrid.append(createProduct(product));

        totalPrice += product.price;
    }

    addCategories();

    dom.visibleProducts.textContent = productList.length;
    dom.categories.textContent = categories.size;
    dom.avgPrice.textContent = (totalPrice / productList.length).toFixed(2);

    dom.cartQuantity.textContent = cart.length;
    dom.cartSubTotal.textContent = "$" + cartTotal.toFixed(2);
}
