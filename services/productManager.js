export class ProductManager {
    constructor() {
        this.products = []
    }
    addProduct(product) {
        this.products.push(product)
        return `new product added`
    }
    getAllProducts() {
        for(let key of this.products){
            console.log(key.getInfo())
        }
        return `this is all products`
    }
    findProductByName(name) {
        const product = this.products.find(prod => prod.name === name)
        return product || `bunday name bo'yicha ma'lumot topilmadi`
    }
    deleteProduct(id) {
        return this.products = this.products.filter(product => product.id !== id)
    }
}