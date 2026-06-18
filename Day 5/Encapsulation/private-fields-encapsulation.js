/*
=========================================================
Topic : Encapsulation using Private Fields
=========================================================

THEORY

Modern JavaScript provides true encapsulation
using Private Fields.

Private Fields were introduced in ES2022.

They use the # symbol.

Example

class User{

    #password;

}

Private members can only be accessed
inside the class.

---------------------------------------------------------

Benefits

✔ True Privacy

✔ Better Security

✔ Cleaner Code

✔ Easier Maintenance

✔ Native Language Support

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
// Private Balance
// ======================================

class BankAccount{

    #balance;

    constructor(balance){

        this.#balance = balance;

    }

    deposit(amount){

        this.#balance += amount;

    }

    withdraw(amount){

        if(amount <= this.#balance){

            this.#balance -= amount;

        }

    }

    getBalance(){

        return this.#balance;

    }

}

const account = new BankAccount(

    1000

);

account.deposit(500);

account.withdraw(200);

console.log("\nExample 2");

console.log(

    account.getBalance()

);




// ======================================
// Example 3
// Private Method
// ======================================

class TaxCalculator{

    #calculateTax(amount){

        return amount * 0.18;

    }

    getTax(amount){

        return this.#calculateTax(

            amount

        );

    }

}

const tax = new TaxCalculator();

console.log("\nExample 3");

console.log(

    tax.getTax(1000)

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

const student = new Student(

    22

);

console.log("\nExample 4");

console.log(student.age);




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

const emp = new Employee(

    50000

);

emp.salary = 70000;

console.log("\nExample 5");

console.log(emp.salary);




// ======================================
// Example 6
// Data Validation
// ======================================

class Product{

    #price;

    constructor(price){

        this.#price = price;

    }

    setPrice(price){

        if(price > 0){

            this.#price = price;

        }

    }

    getPrice(){

        return this.#price;

    }

}

const product = new Product(

    1000

);

product.setPrice(

    1500

);

console.log("\nExample 6");

console.log(

    product.getPrice()

);




// ======================================
// Example 7
// Real Encapsulation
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

    balance(){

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

    wallet.balance()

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

1300

--------------------------------

Example 3

180

--------------------------------

Example 4

22

--------------------------------

Example 5

70000

--------------------------------

Example 6

1500

--------------------------------

Example 7

1500

==================================================

Closure vs Private Fields

Closures

✔ Older Technique

✔ Function Based

✔ More Memory Usage

----------------------------

Private Fields

✔ Modern Technique

✔ Class Based

✔ Cleaner Syntax

✔ Better Readability

==================================================

Interview Notes

✔ Private Fields use # syntax.

✔ Private Fields provide true encapsulation.

✔ Private Methods are supported.

✔ Getters and Setters control access.

✔ Direct access outside class is impossible.

✔ Modern JavaScript prefers Private Fields
over Closure-based encapsulation.

==================================================

Interview Questions

Q1. What is Encapsulation?

Answer:

Encapsulation is the process of hiding internal
implementation details and exposing only the
required functionality.

------------------------------------------------

Q2. What are Private Fields?

Answer:

Private Fields are class members that can only
be accessed inside the class where they are
declared.

------------------------------------------------

Q3. How are Private Fields declared?

Answer:

Using #

Example

#password

------------------------------------------------

Q4. Why are Getters and Setters useful?

Answer:

They provide controlled access and validation
for private data.

------------------------------------------------

Q5. Closure vs Private Fields?

Answer:

Closures

✔ Older approach

✔ Function-based

Private Fields

✔ Modern approach

✔ Class-based

✔ Cleaner and easier to maintain

==================================================

*/