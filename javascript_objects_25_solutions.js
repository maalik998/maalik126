// JavaScript Objects — 25 Practice Questions
// Each numbered example is wrapped in its own block so it can run in this file.

// 1. Student object and all information
{
  const student = { name: "Ali", age: 20, major: "Computer Science", grade: "B" };
  console.log("1. Student:", student);
}

// 2. Car properties with dot notation
{
  const car = { brand: "Toyota", model: "Corolla", color: "Blue", year: 2023 };
  console.log("2. Car:", car.brand, car.model);
}

// 3. Book properties with bracket notation
{
  const book = { title: "The Great Gatsby", author: "F. Scott Fitzgerald", pages: 180, genre: "Fiction" };
  console.log("3. Book:", book["title"], "by", book["author"]);
}

// 4. Update student age and grade with dot notation
{
  const student = { name: "Ali", age: 20, major: "Computer Science", grade: "B" };
  student.age = 21;
  student.grade = "A";
  console.log("4. Updated student:", student);
}

// 5. Update customer city with bracket notation
{
  const customer = { name: "Hodan", phone: "0612345678", city: "Mogadishu" };
  customer["city"] = "Hargeisa";
  console.log("5. Updated customer:", customer);
}

// 6. Add properties with dot and bracket notation
{
  const student = { name: "Amina", major: "Data Science" };
  student.nationality = "Somali";
  student["phoneNumber"] = "0615555555";
  console.log("6. Student:", student);
}

// 7. Method using this.name
{
  const student = {
    name: "Ahmed",
    age: 22,
    major: "Information Technology",
    greet() { console.log(`Hello, my name is ${this.name}`); }
  };
  student.greet();
}

// 8. Method displaying account holder and balance
{
  const bankAccount = {
    holderName: "Mohamed",
    balance: 2500,
    showBalance() { console.log(`${this.holderName}'s balance is $${this.balance}`); }
  };
  bankAccount.showBalance();
}

// 9. Calculate total product value
{
  const product = {
    name: "Laptop", price: 750, quantity: 10,
    calculateTotal() { return this.price * this.quantity; }
  };
  console.log("9. Total value:", product.calculateTotal());
}

// 10. Display employee keys and values with for...in
{
  const employee = { name: "Fatima", position: "Developer", department: "IT", salary: 900 };
  for (const key in employee) console.log(`10. ${key}: ${employee[key]}`);
}

// 11. Display property names with Object.keys()
{
  const student = { name: "Hassan", age: 21, major: "Computer Science", grade: "A" };
  console.log("11. Property names:", Object.keys(student));
}

// 12. Display property values with Object.values()
{
  const student = { name: "Maryan", age: 20, major: "Data Science", grade: "B" };
  console.log("12. Property values:", Object.values(student));
}

// 13. Display key-value pairs with Object.entries()
{
  const product = { name: "Phone", price: 350, category: "Electronics", stock: 20 };
  for (const [key, value] of Object.entries(product)) console.log(`13. ${key}: ${value}`);
}

// 14. Student with courses array
{
  const student = { name: "Ahmed", age: 21, major: "Computer Science", courses: ["JavaScript", "Python", "SQL"] };
  console.log("14. Student:", student.name, "Courses:", student.courses.join(", "));
}

// 15. Employee with skills array
{
  const employee = { name: "Hodan", position: "Data Analyst", skills: ["Python", "SQL", "Excel", "Power BI"] };
  console.log("15. Employee:", employee.name, "Skills:", employee.skills.join(", "));
}

// 16. Restaurant menu: first and last items
{
  const restaurant = { name: "Hodan Restaurant", location: "Mogadishu", menu: ["Rice", "Pasta", "Chicken", "Fish"] };
  console.log("16. Restaurant:", restaurant.name, "First:", restaurant.menu[0], "Last:", restaurant.menu[restaurant.menu.length - 1]);
}

// 17. Add a course and update another course
{
  const student = { name: "Amina", courses: ["Statistics", "Python", "Machine Learning", "Database"] };
  student.courses.push("NLP");
  student.courses[student.courses.indexOf("Database")] = "SQL";
  console.log("17. Updated student:", student);
}

// 18. Student with nested address object
{
  const student = { name: "Abdullahi", address: { city: "Mogadishu", district: "Hodan", street: "Makaar" } };
  console.log("18. Student:", student.name, "City:", student.address.city);
}

// 19. Customer with nested account object
{
  const customer = { name: "Khadra", account: { accountNumber: "ACC5001", accountType: "Savings", balance: 3200 } };
  console.log("19. Customer:", customer.name, "Balance:", customer.account.balance);
}

// 20. Update phone in nested contact object
{
  const employee = { name: "Hassan", position: "IT Manager", contact: { phone: "0611122334", email: "hassan@company.com" } };
  employee.contact.phone = "0619988776";
  console.log("20. Updated contact:", employee.contact);
}

// 21. Access nested array and object properties
{
  const student = { name: "Mohamed", studentId: "S001", courses: ["JavaScript", "Database", "Networking"], address: { city: "Mogadishu", district: "Wadajir" } };
  console.log("21. Student:", student.name, "Second course:", student.courses[1], "City:", student.address.city);
}

// 22. Product with features and supplier
{
  const product = { name: "Laptop", price: 900, features: ["8GB RAM", "256GB SSD", "Core i5"], supplier: { name: "SomTech", country: "Somalia" } };
  console.log("22. Product:", product.name, "Features:", product.features.join(", "), "Supplier:", product.supplier.name);
}

// 23. Student constructor function
{
  function Student(name, age, major) {
    this.name = name;
    this.age = age;
    this.major = major;
  }
  const student1 = new Student("Ali", 20, "Computer Science");
  const student2 = new Student("Amina", 22, "Data Science");
  console.log("23. Students:", student1, student2);
}

// 24. Car class with showInfo() method
{
  class Car {
    constructor(brand, year) { this.brand = brand; this.year = year; }
    showInfo() { console.log(`${this.brand} (${this.year})`); }
  }
  const car1 = new Car("Toyota", 2022);
  const car2 = new Car("BMW", 2024);
  car1.showInfo();
  car2.showInfo();
}

// 25. Parse JSON, add a property, then stringify
{
  const studentJSON = '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';
  const student = JSON.parse(studentJSON);
  console.log("25. Name:", student.name, "Courses:", student.courses.join(", "));
  student.university = "Jamhuriya University";
  const updatedJSON = JSON.stringify(student);
  console.log("Updated JSON:", updatedJSON);
}




