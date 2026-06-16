// TASK 10: PRODUCT API DASHBOARD

console.log("\n--- Product API Dashboard ---");

function loadProductDashboard() {
    fetch('https://fakestoreapi.com/products?limit=5')

    .then(response => response.json())
    .then(products => {
      console.log(`\n>>> Total products fetched: ${products.length}`);
      
      let itemsAboveThreshold = 0;

      products.forEach(product => {
        console.log(`Product Title: ${product.title}`);

        if ((product.price * 80) > 1000) {
          itemsAboveThreshold++;
        }
      });
      
      console.log(`Total products above ₹1000: ${itemsAboveThreshold}`);
    })
    .catch(error => console.error("Error executing API Task:", error));
}
loadProductDashboard();
