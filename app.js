const express = require('express')

const app = express();
app.use(express.json())

const cartRoute = require('./routes/cart');
const productsRoute = require('./routes/products');
const userRoute = require('./routes/user');

app.use('/users',userRoute)
app.use('/products',productsRoute)
app.use('/carts',cartRoute)

app.use('/',(req,res)=>{
    res.status(404).send('404- page not found')
})

app.listen(3000,()=>{
    console.log('server is running on port 3000')
})