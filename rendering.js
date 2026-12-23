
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
    //console.log("inside create cart item function");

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
