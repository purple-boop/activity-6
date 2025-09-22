// //ES6
// class Bike {
//   constructor(price, max_speed) {
//     this.price = price;
//     this.max_speed = max_speed;
//     this.miles = 0; 
//   }

//   displayInfo() {
//     console.log(
//       `Price: $${this.price}, Max Speed: ${this.max_speed} km/h, Miles: ${this.miles}`
//     );
//   }

//   drive() {
//     console.log("Driving");
//     this.miles += 10;
//   }

//   reverse() {
//     console.log("Reversing");
//     this.miles = Math.max(0, this.miles - 5);
//   }
// }

// const bike1 = new Bike(500, 40);
// const bike2 = new Bike(800, 60);
// const bike3 = new Bike(1000, 80);

// bike1.drive();
// bike1.drive();
// bike1.drive();
// bike1.reverse();
// bike1.displayInfo();

// bike2.drive();
// bike2.drive();
// bike2.reverse();
// bike2.reverse();
// bike2.displayInfo(); 

// bike3.reverse();
// bike3.reverse();
// bike3.reverse();
// bike3.displayInfo();


// //ES5 WITHOUT PROTOTYPE
// function Bike(price, max_speed) {
//   this.price = price;
//   this.max_speed = max_speed;
//   this.miles = 0;

//   this.displayInfo = function() {
//     console.log(
//       "Price: $" + this.price +
//       ", Max Speed: " + this.max_speed + " km/h" +
//       ", Miles: " + this.miles
//     );
//   };

//   this.drive = function() {
//     console.log("Driving");
//     this.miles += 10;
//   };

//   this.reverse = function() {
//     console.log("Reversing");
//     this.miles = Math.max(0, this.miles - 5);
//   };
// }

// var bike1 = new Bike(500, 40);
// var bike2 = new Bike(800, 60);
// var bike3 = new Bike(1000, 80);

// bike1.drive(); bike1.drive(); bike1.drive(); bike1.reverse(); bike1.displayInfo();
// bike2.drive(); bike2.drive(); bike2.reverse(); bike2.reverse(); bike2.displayInfo();
// bike3.reverse(); bike3.reverse(); bike3.reverse(); bike3.displayInfo();

//ES% WITH PROTOTYPE
// function Bike(price, max_speed) {
//   this.price = price;
//   this.max_speed = max_speed;
//   this.miles = 0;
// }

// Bike.prototype.displayInfo = function() {
//   console.log(
//     "Price: $" + this.price +
//     ", Max Speed: " + this.max_speed + " km/h" +
//     ", Miles: " + this.miles
//   );
// };

// Bike.prototype.drive = function() {
//   console.log("Driving");
//   this.miles += 10;
// };

// Bike.prototype.reverse = function() {
//   console.log("Reversing");
//   this.miles = Math.max(0, this.miles - 5);
// };

// var bike1 = new Bike(500, 40);
// var bike2 = new Bike(800, 60);
// var bike3 = new Bike(1000, 80);

// bike1.drive(); bike1.drive(); bike1.drive(); bike1.reverse(); bike1.displayInfo();
// bike2.drive(); bike2.drive(); bike2.reverse(); bike2.reverse(); bike2.displayInfo();
// bike3.reverse(); bike3.reverse(); bike3.reverse(); bike3.displayInfo();
