// TASK 7: BANK ACCOUNT SYSTEM
console.log("\n--- Bank Account System ---");

function createBankAccount(intialBalance =0){
    let balance=intialBalance;

    return{
        deposit(amonut){
            balance += amonut;
            return balance;
        },
        withdraw(amount){
            if(amount>balance){
                console.log("Insufficent funds!");
                return balance;
            }
            balance -= amount;
            return balance;
        },
        checkBalance(){
            return balance;
        }
    };
}
    const myAccount =createBankAccount(5000);
    console.log("Balance after deposit:",myAccount.deposit(2000));
    console.log("Balance after withdrawal:",myAccount.withdraw(1500));


