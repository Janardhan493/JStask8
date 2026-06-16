// TASK 6: ONLINE FOOD DELIVERY


console.log("\n--- TASK 6: Online Food Delivery ---");

function placeOrder(customerName, ...items){
    console.log(`Customer Name: ${customerName}`);
    console.log(`Ordered Items: ${items.join(', ')}`);
    console.log(`Calculate Item: ${items.length}`);
}

placeOrder("Viram", "Pizza","Burger","Coke");