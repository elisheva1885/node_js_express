const indexR = require("./index")
const productsR = require("./products")
const vipR = require("./vip")
const shopR = require("./shop")
const countryR = require("./country")

exports.routesInit = (app) => {
    app.use("/", indexR);
    app.use("/products", productsR);
    app.use("/vip", vipR);
    app.use("/shop", shopR);
    app.use("/country", countryR);
    
}