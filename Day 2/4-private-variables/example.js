function createBankAccount() {

    let balance = 1000;

    return {

        deposit(amount){

            balance += amount;

            return balance;

        },

        withdraw(amount){

            balance -= amount;

            return balance;

        },

        getBalance(){

            return balance;

        }

    };

}

const account = createBankAccount();

console.log(account.deposit(500));

console.log(account.withdraw(300));

console.log(account.getBalance());