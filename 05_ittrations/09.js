 const myNum = [1, 2, 3]

let myTotal = myNum.reduce((acc, cVal) => {
    console.log(`acc :${acc} and current val is ${cVal}`)
    return acc + cVal
}, 0)

console.log(myTotal)

const shoppingCart = [
    {
        id: 1,
        itemName: "Apple MacBook Air M2",
        category: "Electronics",
        price: 79999,
        quantity: 1,
        discount: 10,
        inStock: true
    },
    {
        id: 2,
        itemName: "Wireless Mouse",
        category: "Accessories",
        price: 1499,
        quantity: 2,
        discount: 5,
        inStock: true
    },
    {
        id: 3,
        itemName: "Mechanical Keyboard",
        category: "Accessories",
        price: 3499,
        quantity: 1,
        discount: 15,
        inStock: true
    },
    {
        id: 4,
        itemName: "Samsung Monitor",
        category: "Electronics",
        price: 12999,
        quantity: 2,
        discount: 10,
        inStock: true
    },
    {
        id: 5,
        itemName: "USB Type-C Cable",
        category: "Accessories",
        price: 499,
        quantity: 3,
        discount: 0,
        inStock: true
    },
    {
        id: 6,
        itemName: "Sony Headphones",
        category: "Audio",
        price: 5999,
        quantity: 1,
        discount: 20,
        inStock: true
    },
    {
        id: 7,
        itemName: "Bluetooth Speaker",
        category: "Audio",
        price: 2499,
        quantity: 2,
        discount: 5,
        inStock: false
    },
    {
        id: 8,
        itemName: "Laptop Stand",
        category: "Accessories",
        price: 999,
        quantity: 1,
        discount: 0,
        inStock: true
    },
    {
        id: 9,
        itemName: "External SSD 1TB",
        category: "Storage",
        price: 7499,
        quantity: 1,
        discount: 12,
        inStock: true
    },
    {
        id: 10,
        itemName: "Pen Drive 128GB",
        category: "Storage",
        price: 899,
        quantity: 2,
        discount: 8,
        inStock: true
    },
    {
        id: 11,
        itemName: "Web Camera",
        category: "Electronics",
        price: 2999,
        quantity: 1,
        discount: 10,
        inStock: false
    },
    {
        id: 12,
        itemName: "Power Bank",
        category: "Electronics",
        price: 1999,
        quantity: 2,
        discount: 5,
        inStock: true
    },
    {
        id: 13,
        itemName: "Laptop Backpack",
        category: "Lifestyle",
        price: 1499,
        quantity: 1,
        discount: 15,
        inStock: true
    },
    {
        id: 14,
        itemName: "Smart Watch",
        category: "Wearables",
        price: 4999,
        quantity: 1,
        discount: 25,
        inStock: true
    },
    {
        id: 15,
        itemName: "Wireless Charger",
        category: "Accessories",
        price: 1299,
        quantity: 2,
        discount: 10,
        inStock: true
    }
]

let priceToPay = shoppingCart.reduce( (acc,item) => 
    acc+item.price
,0)

console.log(priceToPay)