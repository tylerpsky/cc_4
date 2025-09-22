let products = [
    {sku: "Xbox", name: "Xbox Series X", category: "Consoles", price: 499.99, inventory: 200000},
    {sku: "Playstation", name: "Playstation 5", category: "Consoles", price: 499.99, inventory: 100000},
    {sku: "Nintendo", name: "Nintendo Switch", category: "Nintendo", price: 499.99, inventory: 550000},
    {sku: "PC", name: "Gaming PC", category: "Computers", price: 1999.99, inventory: 50000},
    {sku: "Iphone", name: "Iphone 15 Pro", category: "Phones", price: 999.99, inventory: 50000}
];

for (let product of products) {
    let discount = 0;
    switch(product.category) {
        case "Consoles":
            discount = 0.20;
            break;
        case "Nintendo":
            discount = 0.10;
            break;
        case "Computers":
            discount = 0.05;
            break;
        case "Phones":
            discount = 0.25;
            break;
    }
    let promoPrice = product.price * (1 - discount);
    product.promoPrice = promoPrice.toFixed(2);
}
console.log(products);

let customerTypes = ["regular", "student", "senior"];
for (let i = 0; i < 3; i++) {
    let type = customerTypes[i];
    let total = 0;

    for (let product of products) {
        if (product.inventory > 0) {
            total = total + Number(product.promoPrice);
            product.inventory = product.inventory - 1;
        }
    }

    if (type === "student") {
        total = total * 0.95;
    } else if (type === "senior") {
        total = total * 0.93;
    }

    console.log("Customer " + (i+1) + " total " + total.toFixed(2));
}

let sample = products[0];
for (let key in sample) {
    console.log(key, sample[key]);
}

for (let product of products) {
    for (let [key, value] of Object.entries(product)) {
        console.log(key, value);
    }
}
