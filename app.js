import { Product } from "./models/product.js"
import { ProductManager } from "./services/productManager.js"

let product1 =new Product("Laptop", 1500, "Elektronika")
let product2 =new Product("Book", 80, "Kutubxona")
let product3 =new Product("Mushuk", 15, "Uy hayvoni")

let products=new ProductManager()
console.log(products.addProduct(product1))
console.log(products.addProduct(product2))
console.log(products.addProduct(product3))

console.log(products.getAllProducts())

console.log(products.findProductByName("Laptop"))

console.log(products.deleteProduct(2))