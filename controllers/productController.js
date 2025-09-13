const categories = require("../data/categories")
const products = require("../data/products")

const getAllProducts = (req, res) => {
    res.status(200).send({products:products})
}

function getProductsById(req, res) {
    const ID = req.params.ID;

    const product = products.find(p => p.id == ID);

    if(!product) {
        res.status(400).send({msg:"product not found", status:false})
    }else {
        res.status(200).send({product:product, status:true})
    }
    
}

function createProduct(req, res){
    const cat = categories.find((c)=> c.id == req.body.categoryID) 
    console.log(cat)
    if(!cat) {
        res.status(400).send({msg: "Product not found"})
    }else{
        const newProduct = {
            id: Date.now(),
            name: req.body.name,
            description: req.body.description,
            price: req.body.price,
            stock: req.body.quantity,
            categoryID: cat.id
        }
        products.push(newProduct)
        res.status(200).send({msg: "Product created successfully"})
    }
}

function updateProduct(req, res) {
    const ID = req.params.ID;

    const product = products.find(p => p.id == ID);

    if(!product) {
        res.status(400).send({msg:"Product not found", status:false})
    } else {
         product.name = req.body.name || product.name;
        res.status(200).send({ msg: "Product updated successfully", product, status: true });
    }
}

function deleteProduct(req, res) {
   const ID = req.params.ID;

    const index = products.findIndex(p => p.id == ID);
    
    if(index == -1) {
        res.status(400).send({msg:"Product not found", status:false})
    } else {
        products.splice(index, 1)
        res.status(200).send({msg:"Category deleted successfully"})
    }
}

module.exports = {
    getAllProducts,
    getProductsById, 
    createProduct, 
    updateProduct,
    deleteProduct
}