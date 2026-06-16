// TASK 3: E-COMMERCE CART

console.log("\n---  E-Commerce Cart ---");

const cart=[
    {product:"Shoes",price:2000,qty:2},
    {product:"Watch",price:1500,qty:1},
    {product:"Bag",price:1000,qty:3},
];

//requirements

const totalBill= cart.reduce((total,item)=> total+(item.price*item.qty),0);
const mostExpensive=cart.reduce((max,item)=>item.price>max.price?item:max,cart[0]);
const allProducts=cart.map(item=>item.product);

console.log("Total Bill Amount:",totalBill);
console.log("Most Expensive Product:",mostExpensive.product);
console.log("All Product Name:",allProducts);