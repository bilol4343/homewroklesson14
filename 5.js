class BankAccount {
  constructor(ownerName, accountNumber, balance = 0) {
    this.ownerName = ownerName;
    this.accountNumber = accountNumber;
    this.balance = balance;
  }

  deposit(amount) {
    this.balance += amount;
    console.log(`${this.ownerName} hisobiga ${amount} so'm qo'shildi. Yangi balans: ${this.balance} so'm`);
  }

  withdraw(amount) {
    if (amount > this.balance) {
      console.log(` ${this.ownerName}, balansingizda yetarli mablag' yo'q! (Balans: ${this.balance} so'm)`);
    } else {
      this.balance -= amount;
      console.log(`${this.ownerName} hisobidan ${amount} so'm yechildi. Yangi balans: ${this.balance} so'm`);
    }
  }

  showBalance() {
    console.log(` ${this.ownerName} joriy balans: ${this.balance} so'm`);
  }
}

const acc1 = new BankAccount("Javlon", "1001");
const acc2 = new BankAccount("Dilnoza", "1002", 1000);

acc1.deposit(500);
acc1.withdraw(200);
acc1.withdraw(400);
acc1.showBalance();

acc2.deposit(700);
acc2.withdraw(1200);
acc2.showBalance();
