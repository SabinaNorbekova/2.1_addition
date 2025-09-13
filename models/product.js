export class Product{
    constructor(name,price,category){
        this.name=name
        this.price=price
        this.category=category
    }
    getInfo(){
        return `Nomi: ${this.name} | Narxi: ${this.price} | Kategoriya: ${this.category}`
    }
}