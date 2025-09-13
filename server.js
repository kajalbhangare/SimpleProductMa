const express = require('express')
require('dotenv').config()

const productRouter = require('./routes/productRouter');
const categoryRouter = require('./routes/categoryRouter');
const brandRouter=require('./routes/brandRouter')
const {getProductsById} = require('./controllers/productController')

const app = express()
const port = process.env.PORT || 3000

app.use(express.json())


app.get('/', (req, res) => res.send('Hello World!'))


app.use('/api/product', productRouter)
app.use('/api/category', categoryRouter)
app.use('/api/brand',brandRouter)

app.listen(port, () => console.log(`Example app listening on port ${port}!`))


//http://localhost:7000/api/product/getAllProducts
//http://localhost:7000/api/product/getProductsById/123
//http://localhost:7000/api/catgeory/getCategoryById/17574
//http://localhost:7000/api/category/createCategory
//http://localhost:7000/api/product/createProduct
// http://localhost:7000/api/product/updateProduct/173
//http://localhost:7000/api/category/updateCategory/76
//http://localhost:7000/api/category/deleteCategory/7
// http://localhost:7000/api/product/deleteProduct/17
//http://localhost:7000/api/brand/getAllBrands