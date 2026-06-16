// TASK 15: WHATSAPP GROUP MANAGEMENT

console.log("\n--- TASK 15: WhatsApp Group Management ---");

let whatsappGroup = ["Jaan", "Babu", "Chari"];
console.log("Initial Group:", [...whatsappGroup]);

whatsappGroup.push("David");   
whatsappGroup.unshift("Boss"); 
console.log("After adding 'David' and 'Boss':", [...whatsappGroup]);

whatsappGroup.pop();   
whatsappGroup.shift(); 

console.log("After removing from start and end:", [...whatsappGroup]);

whatsappGroup.splice(1, 0, "Ethan");

console.log("Final Group List:", whatsappGroup);