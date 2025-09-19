const express = require('express');
const app = express();
const port = 3000;

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`)
})

app.get('/', (req, res) => {

    res.send(req.query)
})
const products = []

for(let i =0;i<100;i++){
    products.push({
        id:i,
        name:"sản phẩm "+i
    })
}

console.log("álkjflksajdfklsadjfsd")
app.get('/product/:limit/:search', (req, res) => {
    return res.json(req.params)
})