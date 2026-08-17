 //Salary Calculator

let salary = 30000;
let bonus = 5000;
let tax = 2000;

let finalSalary = salary + bonus - tax;

console.log("1. Salary Calculator");
console.log("Final Salary:", finalSalary);


// 2. Predict the Output

let a = 10;
let b = a++;
let c = ++a;

console.log("\n2. Predict the Output");
console.log(a);
console.log(b);
console.log(c);


// 3. Logical Operators

console.log("\n3. Logical Operators");

console.log(10 > 5 && 20 < 10 || 5 === "5");

console.log(10 < 5 || 20 >= 20 && 5 == "5");

console.log(!(10 > 5));



// 4. ATM Withdrawal

console.log("\n4. ATM Withdrawal");

let balance = 10000;
let withdrawal = 2500;

if (withdrawal <= 0) {
    console.log("Error: Withdrawal must be greater than 0");
} else if (withdrawal > balance) {
    console.log("Error: Insufficient balance");
} else if (withdrawal % 100 !== 0) {
    console.log("Error: Withdrawal must be a multiple of 100");
} else {
    balance = balance - withdrawal;

    console.log("Withdrawal successful");
    console.log("Remaining balance:", balance);
}


// 5. Student Grade

console.log("\n5. Student Grade");

let mark = 78;

if (mark >= 90 && mark <= 100) {
    console.log("A");
} else if (mark >= 80 && mark <= 89) {
    console.log("B");
} else if (mark >= 70 && mark <= 79) {
    console.log("C");
} else if (mark >= 60 && mark <= 69) {
    console.log("D");
} else {
    console.log("Fail");
}


// 6. Nested Login

console.log("\n6. Nested Login");

let username = "admin";
let password = "1234";
let otp = 5555;

if (username === "admin") {

    if (password === "1234") {

        if (otp === 5555) {
            console.log("Login successful");
        } else {
            console.log("Incorrect OTP");
        }

    } else {
        console.log("Incorrect password");
    }

} else {
    console.log("Incorrect username");
}


// 7. Number Pattern

console.log("\n7. Number Pattern");

for (let i = 1; i <= 10; i++) {
    console.log(i);
}


// 8. Multiplication Table

console.log("\n8. Multiplication Table");

let num = 7;

for (let i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}


// 9. Reverse Countdown

console.log("\n9. Reverse Countdown");

let count = 10;

while (count >= 0) {
    console.log(count);
    count--;
}


// 10. OTP System

console.log("\n10. OTP System");

let correctOTP = 1234;
let attempts = 0;
let verified = false;

// Demo OTP values
let enteredOTPs = [1111, 2222, 1234];

while (attempts < 3) {

    let enteredOTP = enteredOTPs[attempts];

    console.log("Entered OTP:", enteredOTP);

    attempts++;

    if (enteredOTP === correctOTP) {
        console.log("OTP verified");
        verified = true;
        break;
    } else {
        console.log("Incorrect OTP");
    }
}

if (!verified) {
    console.log("Account blocked");
}




// 11. Array Search

console.log("\n11. Array Search");

let fruits = [
    "apple",
    "banana",
    "orange",
    "grapes",
    "mango"
];

for (let fruit of fruits) {
    console.log(fruit);
}

console.log("First fruit:", fruits[0]);
console.log("Last fruit:", fruits[fruits.length - 1]);


// 12. Object Details

console.log("\n12. Object Details");

let employee = {
    name: "Arun",
    empId: "STK-101",
    role: "Developer",
    salary: 45000
};

for (let key in employee) {
    console.log(key + ":", employee[key]);
}


// 13. Calculator Function

console.log("\n13. Calculator Function");

function calculator(a, b, operator) {

    if (operator === "+") {
        return a + b;

    } else if (operator === "-") {
        return a - b;

    } else if (operator === "*") {
        return a * b;

    } else if (operator === "/") {
        return a / b;

    } else if (operator === "%") {
        return a % b;

    } else {
        return "Invalid operator";
    }
}

console.log(calculator(20, 5, "+"));
console.log(calculator(20, 5, "-"));
console.log(calculator(20, 5, "*"));
console.log(calculator(20, 5, "/"));
console.log(calculator(20, 5, "%"));


// 14. Employee Salary

console.log("\n14. Employee Salary");

function salaryDetails(salary, bonus) {
    return salary + bonus;
}

console.log(salaryDetails(40000, 5000));


// 15. Function With Default Parameter

console.log("\n15. Default Parameter");

function employeeDetails(name, role = "Trainee") {
    console.log("Name:", name);
    console.log("Role:", role);
}

employeeDetails("Arun");

employeeDetails("Kamal", "Developer");



// 16. Callback Task

console.log("\n16. Callback Task");

function add(a, b) {
    return a + b;
}

function sub(a, b) {
    return a - b;
}

function mul(a, b) {
    return a * b;
}

function calculate(a, b, callback) {

    let result = callback(a, b);

    console.log("Result:", result);
}

calculate(20, 5, add);

calculate(20, 5, sub);

calculate(20, 5, mul);


// 17. Generator Task

console.log("\n17. Generator Task");

function* rewards() {

    yield "₹100 Cashback";

    yield "10% Discount";

    yield "₹500 Cashback";

    yield "20% Discount";

    yield "Better Luck Next Time";
}

let reward = rewards();

console.log(reward.next().value);
console.log(reward.next().value);
console.log(reward.next().value);
console.log(reward.next().value);
console.log(reward.next().value);




// 18. Spread Operator

console.log("\n18. Spread Operator");

let frontend = [
    "HTML",
    "CSS",
    "JavaScript"
];

let backend = [
    "Node",
    "Express",
    "MongoDB"
];

let fullStack = [
    ...frontend,
    ...backend
];

console.log(fullStack);


// 19. Array Destructuring

console.log("\n19. Array Destructuring");

let student = [
    "Arun",
    "ECE",
    8.5,
    "Developer"
];

let [
    studentName,
    department,
    cgpa,
    studentRole
] = student;

console.log("Name:", studentName);
console.log("Department:", department);
console.log("CGPA:", cgpa);
console.log("Role:", studentRole);


// 20. Nested Object Destructuring

console.log("\n20. Nested Object Destructuring");

let company = {

    name: "Stackly",

    employee: {
        name: "Arun",
        role: "Developer",
        salary: 50000
    }
};

let {
    employee: {
        name: employeeName,
        role,
        salary: employeeSalary
    }
} = company;

console.log("Employee Name:", employeeName);
console.log("Role:", role);
console.log("Salary:", employeeSalary);




console.log("\n======================================");
console.log("FINAL CHALLENGE");
console.log("STUDENT MANAGEMENT SYSTEM");
console.log("======================================");


let students = [

    {
        name: "Arun",
        department: "ECE",
        mark: 85
    },

    {
        name: "Kamal",
        department: "CSE",
        mark: 72
    },

    {
        name: "Livin",
        department: "ECE",
        mark: 92
    }

];


//  Print all students

function printAllStudents() {

    console.log("\nAll Students:");

    for (let student of students) {

        let {
            name,
            department,
            mark
        } = student;

        console.log(
            "Name:",
            name,
            "| Department:",
            department,
            "| Mark:",
            mark
        );
    }
}


//  Print only ECE students

function printECEStudents() {

    console.log("\nECE Students:");

    for (let student of students) {

        let {
            name,
            department,
            mark
        } = student;

        if (department === "ECE") {

            console.log(
                "Name:",
                name,
                "| Mark:",
                mark
            );
        }
    }
}


// Students who scored above 80

function printAbove80() {

    console.log("\nStudents who scored above 80:");

    for (let student of students) {

        let {
            name,
            mark
        } = student;

        if (mark > 80) {

            console.log(
                name,
                "-",
                mark
            );
        }
    }
}


//Calculate total marks

function calculateTotal() {

    let total = 0;

    for (let student of students) {

        let {
            mark
        } = student;

        total = total + mark;
    }

    return total;
}


// Calculate average

function calculateAverage() {

    let total = calculateTotal();

    return total / students.length;
}


//  Find highest mark

function findHighest() {

    let highest = students[0].mark;

    for (let student of students) {

        let {
            mark
        } = student;

        if (mark > highest) {

            highest = mark;
        }
    }

    return highest;
}


// Find lowest mark

function findLowest() {

    let lowest = students[0].mark;

    for (let student of students) {

        let {
            mark
        } = student;

        if (mark < lowest) {

            lowest = mark;
        }
    }

    return lowest;
}


printAllStudents();

printECEStudents();

printAbove80();

console.log("\nTotal Marks:", calculateTotal());

console.log("Average:", calculateAverage());

console.log("Highest Mark:", findHighest());

console.log("Lowest Mark:", findLowest());
