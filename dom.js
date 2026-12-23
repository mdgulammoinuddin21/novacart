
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
                    <!-- SVG -->
                </button>

                <button class="delete-btn" title="Delete Product">
                    <!-- SVG -->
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
