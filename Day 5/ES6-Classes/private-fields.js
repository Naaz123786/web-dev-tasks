/*
=========================================================
Topic : Private Fields in JavaScript
=========================================================

THEORY

Traditionally JavaScript did not have true
private properties.

Developers used closures to hide data.

ES2022 introduced:

Private Fields

using

#

symbol.

---------------------------------------------------------

Example

class User{

    #password;

}

The #password field can only be accessed
inside the class.

Attempting to access it outside the class
causes an error.

---------------------------------------------------------

Benefits

✔ Data Hiding

✔ Encapsulation

✔ Better Security

✔ Controlled Access

=========================================================
*/


// ======================================
// Example 1
// Basic Private Field
// ======================================

class User{

    #password;

    constructor(name,password){

        this.name = name;

        this.#password = password;

    }

    getPassword(){

        return this.#password;

    }

}

const user1 = new User(

    "Naznin",

    "12345"

);

console.log("Example 1");

console.log(user1.name);

console.log(

    user1.getPassword()

);


/*
user1.#password

❌ SyntaxError
*/


// ======================================
// Example 2
// Update Private Field
// ======================================

class Account{

    #balance;

    constructor(balance){

        this.#balance = balance;

    }

    deposit(amount){

        this.#balance += amount;

    }

    getBalance(){

        return this.#balance;

    }

}

const account1 = new Account(

    1000

);

account1.deposit(

    500

);

console.log("\nExample 2");

console.log(

    account1.getBalance()

);




// ======================================
// Example 3
// Private Method
// ======================================

class Bank{

    #calculateTax(amount){

        return amount * 0.1;

    }

    getTax(amount){

        return this.#calculateTax(

            amount

        );

    }

}

const bank1 = new Bank();

console.log("\nExample 3");

console.log(

    bank1.getTax(1000)

);




// ======================================
// Example 4
// Getter
// ======================================

class Student{

    #age;

    constructor(age){

        this.#age = age;

    }

    get age(){

        return this.#age;

    }

}

const student1 = new Student(

    22

);

console.log("\nExample 4");

console.log(

    student1.age

);




// ======================================
// Example 5
// Setter
// ======================================

class Employee{

    #salary;

    constructor(salary){

        this.#salary = salary;

    }

    set salary(value){

        if(value > 0){

            this.#salary = value;

        }

    }

    get salary(){

        return this.#salary;

    }

}

const emp1 = new Employee(

    50000

);

emp1.salary = 60000;

console.log("\nExample 5");

console.log(

    emp1.salary

);




// ======================================
// Example 6
// Multiple Private Fields
// ======================================

class Person{

    #firstName;

    #lastName;

    constructor(first,last){

        this.#firstName = first;

        this.#lastName = last;

    }

    fullName(){

        return `${this.#firstName}
        ${this.#lastName}`;

    }

}

const p1 = new Person(

    "Ali",

    "Khan"

);

console.log("\nExample 6");

console.log(

    p1.fullName()

);




// ======================================
// Example 7
// Encapsulation Example
// ======================================

class Wallet{

    #money;

    constructor(amount){

        this.#money = amount;

    }

    spend(amount){

        if(amount <= this.#money){

            this.#money -= amount;

        }

    }

    checkBalance(){

        return this.#money;

    }

}

const wallet = new Wallet(

    2000

);

wallet.spend(

    500

);

console.log("\nExample 7");

console.log(

    wallet.checkBalance()

);




/*

==================================================

Expected Output

==================================================

Example 1

Naznin

12345

--------------------------------

Example 2

1500

--------------------------------

Example 3

100

--------------------------------

Example 4

22

--------------------------------

Example 5

60000

--------------------------------

Example 6

Ali Khan

--------------------------------

Example 7

1500

==================================================

Private Field Rules

✔ Only accessible inside class

✔ Cannot be accessed outside

✔ Starts with #

✔ Supports methods, getters, setters

==================================================

Interview Notes

✔ Private Fields were introduced in ES2022.

✔ Private members use # syntax.

✔ They provide true encapsulation.

✔ Private methods are also supported.

✔ Getters and Setters provide controlled access.

✔ Direct access outside class causes SyntaxError.

==================================================

Interview Questions

Q1. What are Private Fields?

Answer:

Private Fields are class properties that can
only be accessed within the class itself.

------------------------------------------------

Q2. How are Private Fields declared?

Answer:

Using #

Example

#password

------------------------------------------------

Q3. Why use Private Fields?

Answer:

To achieve encapsulation and protect internal
data from external modification.

------------------------------------------------

Q4. Can Private Fields be accessed outside
the class?

Answer:

No.

Attempting to access them causes a SyntaxError.

------------------------------------------------

Q5. Difference between normal property
and private property?

Answer:

Normal Property

✔ Accessible everywhere

Private Property

✔ Accessible only inside class

==================================================

*/