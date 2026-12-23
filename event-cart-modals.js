
// Refresh button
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


// Cart event delegation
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
                //console.log("dec btn called");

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


// Product grid event delegation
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
        //console.log("add to cart");
        
        dom.cartQuantity.textContent = cartQuantity;

        showToast(`Added "${product.title}" to cart`, "success");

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


// Cart drawer
dom.cartBtn.addEventListener("click", () => {

    dom.cartOverlay.classList.add("show");
    dom.cartDrawer.classList.add("open");
});

dom.cartCloseBtn.addEventListener("click", () => {
    closeCart();
});


// Initial API call
fetchProducts();
