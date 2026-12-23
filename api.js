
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
