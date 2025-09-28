const express =  require("express");
const router = express.Router()
router.get("/", (req,res)=>{
    let products = [
        {name: "Melon", price:5, id: 1},
        {name: "Mango", price:2, id: 2},
        {name: "Kivi", price:7, id: 3},
    ]
    res.json(products)
})

module.exports = router;