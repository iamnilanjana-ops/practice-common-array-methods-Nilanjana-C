// Task 1: Create the Order System
let orders = [
  ["Latte", "Tea", "Espresso"],       // drinks
  ["Croissant", "Muffin", "Bagel"]    // pastries
];

// Task 2: Log the number of drinks and pastries
console.log("Number of drinks:", orders[0].length);
console.log("Number of pastries:", orders[1].length);

// Task 3: Access Orders Using Bracket Notation (hardcoded)
console.log("First drink:", orders[0][0]);       // Latte
console.log("Last pastry:", orders[1][2]);      // Bagel
console.log("Second drink:", orders[0][1]);     // Tea

// Task 4: Access Orders Dynamically with Variables
let drinkIndex = 2;      // index for Espresso
let pastryIndex = 1;     // index for Muffin
console.log("Selected drink:", orders[0][drinkIndex]);
console.log("Selected pastry:", orders[1][pastryIndex]);

// Task 5: Loop Through All Drinks Dynamically
console.log("All drinks:");
for (let i = 0; i < orders[0].length; i++) {
  console.log(orders[0][i]);
}

// Task 6: Add a New Order & Track Length
orders[0].push("Flat White");   // add new drink
console.log("Updated number of drinks:", orders[0].length);

// Use variables to log dynamically
let newDrinkIndex = orders[0].length - 1;  // last drink
console.log("Newly added drink:", orders[0][newDrinkIndex]);
