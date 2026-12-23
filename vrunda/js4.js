
function bankAccount(balance) {

    let transactions = [];

    function deposit(amount) {
        balance += amount;
        transactions.push("Deposited: ₹" + amount);
    }

    function withdraw(amount) {
        if(amount <= balance) {
            balance -= amount;
            transactions.push("Withdrawn: ₹" + amount);
        }
        else {
            transactions.push("Insufficient Balance");
        }
    }

    function checkBalance() {
        console.log("Balance: ₹" + balance);
    }

    function showTransactions() {
        transactions.forEach(t => console.log(t));
    }

    return {deposit, withdraw, checkBalance, showTransactions};
}

let account = bankAccount(5000);

account.deposit(2000);
account.withdraw(1000);
account.withdraw(10000);

account.checkBalance();
account.showTransactions();
