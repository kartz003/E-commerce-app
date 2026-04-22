const Product = require("./../db/product");

async function addProduct(model) {
    let product = new Product({
        ...model
    });
    await product.save();
    return product.toObject();
}

async function getProducts() {
    let products = await Product.find();
    return products.map((p) => p.toObject());
}

async function getProductById(id) {
    let product = await Product.findById(id);
    return product.toObject();
}

async function updateProduct(id, model) {
    await Product.findByIdAndUpdate(id, model);
    return;
}

async function deleteProduct(id) {
    await Product.findByIdAndDelete(id);
    return;
}

module.exports = { addProduct, getProducts, getProductById, updateProduct, deleteProduct };