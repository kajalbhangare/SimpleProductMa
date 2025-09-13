const brands = require("../data/brand")

const getAllBrands = (req, res) => {
    res.status(200).send({brands: brands})
}

function getBrandById(req, res) {
    const ID = req.params.ID;

    const brand = brands.find(c => c.id == ID);

    if(!brand) {
        res.status(400).send({msg: "brand not found", status:false})
    }else{
        res.status(200).send({brand:brand, status:true})
    }
}

function createBrand(req, res) {
    console.log(req.body)
    newBrand = {
        id: brands.length+1,
        name: req.body.name,
    }
    brands.push(newBrand)
    res.status(200).JSON({msg: "brands created successfully"})
}

function updateBrands(req, res) {
     const ID = req.params.ID;

    const brand = brands.find(c => c.id == ID);

    if(!brand) {
        res.status(400).send({msg:"brand not found", status:false})
    }else{
        brand.name = req.body.name || brand.name;
        res.status(200).send({ msg: "brand updated successfully", brand, status: true });
    }
}

function deleteBrand(req, res) {
    const ID = req.params.ID;

    const index =brands.findIndex(c => c.id == ID);

    if(index == -1) {
        res.status(400).send({msg:"Brand not found", status:false})
    } else {
        brands.splice(index, 1)
        res.status(200).send({msg:"Brand deleted successfully"})
    }
}

module.exports = {
    getAllBrands,
    getBrandById,
    createBrand, 
    updateBrands,
    deleteBrand
}