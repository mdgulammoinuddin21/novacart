const API_BASE_URL = "https://dummyjson.com/product";

let products = [];
let cart = []; //[{id: 1, quantity:1}]
let cartQuantity = 0;

const categories = new Set();
let totalPrice = 0;
let isEditMode = false;

let cartTotal = 0;

/*

product html should be like this

<article class="product" data-id="0">

    <div class="product-image">
        <img src="https://placehold.co/400x300" alt="Headphones">

        <!-- Category -->
        <span class="category-badge">Beauty</span>

        <!-- Rating -->
        <span class="rating-badge">⭐ 2.6</span>
    </div>

    <div class="product-body">

        <!-- Brand -->
        <p class="product-brand">SonicPro</p>

        <!-- Title -->
        <h3>Wireless Headphones</h3>

        <!-- Price and Actions -->
        <div class="product-footer">

            <p class="price">$149.99</p>

            <div class="product-actions">
                <button class="edit-btn" title="Edit Product">
                    <svg xmlns="http://www.w3.org/2000/svg"
                        width="18" height="18" viewBox="0 0 24 24"
                        fill="none" stroke="currentColor"
                        stroke-width="2" stroke-linecap="round"
                        stroke-linejoin="round">
                        <path d="M12 20h9"/>
                        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>
                    </svg>
                </button>

                <button class="delete-btn" title="Delete Product">
                    <svg xmlns="http://www.w3.org/2000/svg"
                        width="18" height="18" viewBox="0 0 24 24"
                        fill="none" stroke="currentColor"
                        stroke-width="2" stroke-linecap="round"
                        stroke-linejoin="round">
                        <path d="M3 6h18"/>
                        <path d="M8 6V4h8v2"/>
                        <path d="m19 6-1 14H6L5 6"/>
                        <path d="M10 11v5"/>
                        <path d="M14 11v5"/>
                    </svg>
                </button>
            </div>

        </div>

        <!-- Add to Cart -->
        <button class="add-cart-btn">Add to Cart</button>

    </div>

</article>

Cart Item html should be like this:
-----------------------------------
<div class="cart-item" data-id="0">
    <img src="https://placehold.co/100x100" alt="Product">

    <div class="cart-item-info">
        <h3>Gucci Bloom Eau de</h3>
        <p>$79.99 each</p>

        <div class="quantity">
            <button class="dec-btn">-</button>
            <span>1</span>
            <button class="inc-btn">+</button>
        </div>
    </div>

    <button class="remove-btn">Remove</button>
</div>

*/

const dom = {
    visibleProducts: document.querySelector("#visible-products"),
    categories: document.querySelector("#categories"),
    avgPrice: document.querySelector("#avg-price"),
    cartSubTotal: document.querySelector("#cart-subtotal"),

    searchInput: document.querySelector(".toolbar input"),
    categoryFilter: document.querySelector("#categoryFilter"),
    sortFilter: document.querySelector("#sortFilter"),
    refreshBtn: document.querySelector("#refreshBtn"),

    modalOverlay: document.querySelector(".modal-overlay"),
    addProductBtn: document.querySelector("#addProductBtn"),
    closeBtn: document.querySelector(".close-btn"),

    cartBtn: document.querySelector("#cartBtn"),
    emptyCart: document.querySelector("#emptyCart"),
    cartItems: document.querySelector(".cart-items"),
    cartQuantity: document.querySelector("#cartBtn span"),
    cartOverlay: document.querySelector(".cart-overlay"),
    cartDrawer: document.querySelector("#cartDrawer"),
    cartCloseBtn: document.querySelector("#closeCart"),

    cartFooter: document.querySelector(".cart-footer"),
    cartUniqueItems: document.querySelector(".cart-row span:first-child"),
    cartTotal: document.querySelector(".cart-row span:last-child"),
    cartDiscountAmount: document.querySelector(".discount span:last-child"),
    cartDiscountedTotal: document.querySelector(".total span:last-child"),

    clearCartBtn: document.querySelector(".clear-btn"),
    checkOutBtn: document.querySelector(".checkout-btn"),

    productGrid: document.querySelector(".product-grid"),
    product: document.querySelector(".product"),
    productImage: document.querySelector(".product-image"),
    productBody: document.querySelector(".product-body"),
    addProdBtn: document.querySelector(".product button"),

    editProdBtn: document.querySelector(".edit-btn"),
    deleteProdBtn: document.querySelector(".delete-btn"),

    modalTitle: document.querySelector("#modalTitle"),
    modalDescription: document.querySelector("#modalDescription"),
    productForm: document.querySelector("#productForm"),
    productTitle: document.querySelector("#title"),
    productPrice: document.querySelector("#price"),
    productCategory: document.querySelector("#category"),
    productBrand: document.querySelector("#brand"),
    productRating: document.querySelector("#rating"),
    productImage: document.querySelector("#image"),
    productCancelBtn: document.querySelector(".cancel-btn"),
    productSaveBtn: document.querySelector("#saveBtn"),

    confirmOverlay: document.querySelector("#confirmOverlay"),
    cancelDelete: document.querySelector("#cancelDelete"),
    confirmDelete: document.querySelector("#confirmDelete"),

    toastContainer: document.querySelector(".toast-container")
};

async function fetchProducts() {
    const response = await fetch(API_BASE_URL + "?limit=200", {
        method:"GET",
        headers: {
            "Content-Type":"application/json"
        }
    });
    const data = await response.json();
    
    for(const product of data.products) {
        let {id, category, rating, brand, title, price, images} = product;
        rating = Number(rating.toFixed(1));
        
        products.push({id, category, rating, brand, title, price, images});
        //console.log(product);
        
    }
    
    //console.log(data);
    renderProducts();
    
}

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




function createSvgIcon(paths) {
    const svg = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "svg"
    );

    svg.setAttribute("width", "18");
    svg.setAttribute("height", "18");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");

    paths.forEach(d => {
        const path = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "path"
        );

        path.setAttribute("d", d);
        svg.append(path);
    });

    return svg;
}

function createCategoryItem(category) {
    const categoryOption = document.createElement("option");
    categoryOption.value = category;
    categoryOption.textContent = category;

    if(category === "All") {
        categoryOption.textContent = `All Categories (${categories.size - 1})`;
    }

    return categoryOption;
}

function createCartItem({id, quantity}) {
    const product = products.find(p => p.id === id);
    console.log("inside create cart item function");

    if(!product)
        return;

    

    const cartItem = document.createElement("div");
    cartItem.classList.add("cart-item");
    cartItem.dataset.id = id;

    const cartItemImage = document.createElement("img");
    cartItemImage.src = product.images[0];

    const cartItemInfo = document.createElement("div");
    cartItemInfo.classList.add("cart-item-info");

    const cartItemTitle = document.createElement("h3");
    cartItemTitle.textContent = product.title;

    const cartItemPrice = document.createElement("p");
    cartItemPrice.textContent = product.price;

    const cartItemQuantity = document.createElement("div");
    cartItemQuantity.classList.add("quantity");
    
    const decBtn = document.createElement("button");
    decBtn.classList.add("dec-btn");
    decBtn.textContent = "-";

    const quantitySpan = document.createElement("span");
    quantitySpan.textContent = quantity;

    const incBtn = document.createElement("button");
    incBtn.classList.add("inc-btn");
    incBtn.textContent = "+";

    cartItemQuantity.append(decBtn, quantitySpan, incBtn);

    cartItemInfo.append(cartItemTitle, cartItemPrice, cartItemQuantity);

    const removeBtn = document.createElement("button");
    removeBtn.classList.add("remove-btn");
    removeBtn.textContent = "Remove";

    cartItem.append(cartItemImage, cartItemInfo, removeBtn);

    return cartItem;

}


function createProduct(product) {

    // Product container
    const productElem = document.createElement("article");
    productElem.classList.add("product");

    productElem.dataset.id = product.id;


    // Product image section
    const productImage = document.createElement("div");
    productImage.classList.add("product-image");

    const image = document.createElement("img");
    image.src = product.images[0];
    image.alt = product.title;

    const category = document.createElement("span");
    category.classList.add("category-badge");
    category.textContent = product.category;

    const rating = document.createElement("span");
    rating.classList.add("rating-badge");
    rating.textContent = "⭐ " + product.rating.toFixed(1);

    productImage.append(image, category, rating);


    // Product body
    const productBody = document.createElement("div");
    productBody.classList.add("product-body");

    const brand = document.createElement("p");
    brand.textContent = product.brand;

    const title = document.createElement("h3");
    title.textContent = product.title;


    // Product footer
    const productFooter = document.createElement("div");
    productFooter.classList.add("product-footer");

    const price = document.createElement("p");
    price.textContent = "$" + product.price;


    // Product actions
    const productActions = document.createElement("div");
    productActions.classList.add("product-actions");


    // Edit button
    const editBtn = document.createElement("button");
    editBtn.classList.add("edit-btn");
    editBtn.title = "Edit Product";

    const editSvg = createSvgIcon([
        "M12 20h9",
        "M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"
    ]);

    editBtn.append(editSvg);


    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.title = "Delete Product";

    const deleteSvg = createSvgIcon([
        "M3 6h18",
        "M8 6V4h8v2",
        "m19 6-1 14H6L5 6",
        "M10 11v5",
        "M14 11v5"
    ]);

    deleteBtn.append(deleteSvg);


    // Append edit and delete buttons
    productActions.append(editBtn, deleteBtn);

    productFooter.append(price, productActions);


    // Add to cart button
    const addBtn = document.createElement("button");
    addBtn.classList.add("add-cart-btn");
    addBtn.textContent = "Add to Cart";


    // Append product body elements
    productBody.append(
        brand,
        title,
        productFooter,
        addBtn
    );


    // Append everything to product container
    productElem.append(productImage, productBody);

    return productElem;
}

dom.refreshBtn.addEventListener("click", () => {
    //renderProducts();

    window.location.reload();
});


dom.addProductBtn.addEventListener("click", function() {
    dom.modalTitle.textContent = "Add New Product";
    dom.modalDescription.textContent = "Fill in the product details below";
    dom.productSaveBtn.textContent = "Create Product";
    isEditMode = false;
    dom.modalOverlay.classList.add("show");
});

dom.closeBtn.addEventListener("click", function() {
    dom.productForm.reset();
    closeModalOverlay();
});

function closeModalOverlay() {
    dom.modalOverlay.classList.remove("show");
}

let selectedProductId = null;

function confirmDelete() {
    if(selectedProductId == null)
        return;

    const product = products.find(p => p.id === selectedProductId);
    deleteProduct(selectedProductId);

    dom.confirmOverlay.classList.remove("show");
    showToast(`Deleted "${product.title}"`, "success");
}

function cancelDelete() {
    selectedProductId = null;
    dom.confirmOverlay.classList.remove("show");
}

dom.confirmDelete.addEventListener("click", confirmDelete);

dom.cancelDelete.addEventListener("click", cancelDelete);

//Event delegation
dom.cartItems.addEventListener("click", (event) => {
    if(event.target.closest(".quantity")) {
        const cartItem = event.target.closest(".cart-item");
        const id = Number(cartItem.dataset.id);

        const cartProduct = cart.find(c => c.id === id);
        const product = products.find(p => p.id === id);

        if(!cartProduct)
            return;
        else {

            if(event.target.closest(".dec-btn")) {
                cartProduct.quantity--;
                if(cartProduct.quantity === 0) {
                    cartItem.remove();
                    cart.splice(cart.findIndex(c => c.id === cartProduct.id), 1);

                    if(cart.length === 0) {
                        dom.emptyCart.style.display = "flex";
                        dom.cartItems.style.display = "none";
                    }
                }
                console.log("dec btn called");
                
                cartQuantity--;
                cartTotal -= product.price;                

            }
            else if(event.target.closest(".inc-btn")) {
                cartProduct.quantity++;
                cartQuantity++;
                cartTotal += product.price;
            }

            const cartItemQuantity = cartItem.querySelector("span");
            cartItemQuantity.textContent = cartProduct.quantity;

            dom.cartQuantity.textContent = cartQuantity;

            const discountAmount = (cartTotal / 10);
        
            updateCart();
            
        }

    }

    else if(event.target.closest(".remove-btn")) {
        const cartItem = event.target.closest(".cart-item");
        const id = Number(cartItem.dataset.id);
        const index = cart.findIndex(c => c.id === id);
        cartQuantity -= cart[index].quantity;
        dom.cartQuantity.textContent = cartQuantity;

        cart.splice(index, 1);

        cartItem.remove();

        if(cart.length === 0) {
            dom.emptyCart.style.display = "flex";
            dom.cartItems.style.display = "none";
        }
    }
});

function clearCart() {
    cart = [];
    cartQuantity = 0;
    dom.cartQuantity.textContent = 0;
    cartTotal = 0.00;

    updateCart();
    
    renderCart();
}

function updateCart() {
    const discountAmount = (cartTotal / 10);
        
    dom.cartTotal.textContent = "$" + cartTotal.toFixed(2);
    dom.cartDiscountAmount.textContent = "-$" + discountAmount.toFixed(2);
    dom.cartDiscountedTotal.textContent = "$" + (cartTotal - discountAmount).toFixed(2);

    dom.cartSubTotal.textContent = "$" + cartTotal.toFixed(2);
}

dom.clearCartBtn.addEventListener("click", () => {
    clearCart();
});

dom.checkOutBtn.addEventListener("click", () => {
    if(cart.length === 0) {
        showToast("Add at least one item before checking out", "warning");
    }
    else {
        showToast(`Order Placed Successfully) (${dom.cartDiscountedTotal.textContent})`, "success");
        clearCart();
        closeCart();
    }
    
    
});

dom.cartOverlay.addEventListener("click", () => {
    closeCart();
});

document.addEventListener("keydown", (event) => {
    if(event.key === "Escape") {
        closeCart();
        closeModalOverlay();
    }
});

function closeCart() {
    dom.cartOverlay.classList.remove("show");
    dom.cartDrawer.classList.remove("open");
}

function showToast(message, type = "success") {

    const toast = document.createElement("div");

    toast.classList.add("toast", type);

    toast.textContent = message;

    toastContainer.append(toast);

    setTimeout(() => {
        toast.classList.add("hide");

        setTimeout(() => {
            toast.remove();
        }, 300);

    }, 3000);
}


//Event Deletgation
dom.productGrid.addEventListener("click", (event) => {
    if(event.target.closest(".edit-btn")) {
        isEditMode = true;
        dom.modalTitle.textContent = "Edit Product";
        dom.modalDescription.textContent = "Update the product details below";
        dom.productSaveBtn.textContent = "Update Product";

        const productElem = event.target.closest(".product");
        const id = Number(productElem.dataset.id);

        const product = products.find(product => product.id === id);

        //{id, category, rating, brand, title, price, images}
        dom.productTitle.value = product.title;
        dom.productCategory.value = product.category;
        dom.productRating.value = product.rating;
        dom.productBrand.value = product.brand;
        dom.productPrice.value = product.price;
        dom.productImage.value = product.images[0];

        dom.productForm.dataset.editId = id;

        dom.modalOverlay.classList.add("show");
    }
    else if(event.target.closest(".delete-btn")) {
        const productElem = event.target.closest(".product");

        const id = Number(productElem.dataset.id);

        selectedProductId = id;
        dom.confirmOverlay.classList.add('show');

    }
    else if(event.target.closest(".add-cart-btn")) {
        const productElem = event.target.closest(".product");
        
        const id = Number(productElem.dataset.id);
        let cartProduct = cart.find(c => c.id === id);

        if(cartProduct) {
            cartProduct.quantity++;
        }
        else {
            cartProduct = {id, quantity:1};
            cart.push(cartProduct);

            
            dom.cartItems.append(createCartItem(cartProduct));
            dom.cartUniqueItems.textContent = `Items (${cart.length})`;
        }
        const product = products.find(p => p.id === id);
        cartTotal += product.price;

        updateCart();

        renderCart();

        cartQuantity++;
        dom.cartQuantity.textContent = cartQuantity;

        showToast(`Added "${product.title}" to cart`, "success");

        console.log("clicked");
        
    }
});


dom.productForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if(isEditMode) {
        const id = Number(dom.productForm.dataset.editId);

        const product = products.find(product => product.id === id);

        product.category = dom.productCategory.value;
        product.rating = Number(dom.productRating.value);
        product.brand = dom.productBrand.value;
        product.title = dom.productTitle.value;
        product.price = Number(dom.productPrice.value);
        product.images = [dom.productImage.value];

        showToast(`Updated "${product.title}"`, "info");
    }
    else {
        //{id, category, rating, brand, title, price, images}
        const id = Date.now();
        const category = dom.productCategory.value;
        const rating = Number(dom.productRating.value);
        const brand = dom.productBrand.value;
        const title = dom.productTitle.value;
        const price = Number(dom.productPrice.value);
        const images = [dom.productImage.value];

        const product = {id, category, rating, brand, title, price, images};

        products.unshift(product);
        const productElem = createProduct(product);

        dom.productGrid.prepend(productElem);
        categories.add(product.category);

        totalPrice += price;

        dom.visibleProducts.textContent = products.length;
        dom.categories.textContent = categories.size;
        dom.avgPrice.textContent = (totalPrice / products.length).toFixed(2);

        showToast(`Added "${product.title}"`, "success");

    }
    dom.productForm.reset();

    dom.modalOverlay.classList.remove("show");
    renderProducts();
});

dom.productCancelBtn.addEventListener("click", () => {
    dom.productForm.reset();
    dom.modalOverlay.classList.remove("show");
});

dom.cartBtn.addEventListener("click", () => {

    dom.cartOverlay.classList.add("show");
    dom.cartDrawer.classList.add("open");
});

dom.cartCloseBtn.addEventListener("click", () => {
    closeCart();
});

fetchProducts();