let balance = 10000;
let attempts = 3;
const correctPin = "1234";

function login(){

    let pin = document.getElementById("pin").value;
    let message = document.getElementById("message");

    if(pin === correctPin){

        document.getElementById("loginPage").style.display = "none";
        document.getElementById("atmPage").style.display = "block";

    }else{

        attempts--;

        if(attempts > 0){
            message.innerHTML =
            ` Wrong PIN! Attempts left: ${attempts}`;
        }else{
            message.innerHTML =
            " Account Locked!";
        }
    }
}

function atmOperation(choice){

    let amount =
    Number(document.getElementById("amount").value);

    let result =
    document.getElementById("result");

    switch(choice){

        case 1:
            result.innerHTML =
            ` Balance: ₹${balance}`;
            break;

        case 2:

            if(amount > 0){
                balance += amount;

                result.innerHTML =
                `₹${amount} deposited.<br>
                New Balance: ₹${balance}`;
            }
            else{
                result.innerHTML =
                "Enter valid amount.";
            }

            break;

        case 3:

            if(amount > 0 && amount <= balance){

                balance -= amount;

                result.innerHTML =
                `₹${amount} withdrawn.<br>
                Remaining Balance: ₹${balance}`;
            }
            else{
                result.innerHTML =
                "Insufficient balance.";
            }

            break;

        case 4:

            document.getElementById("atmPage").style.display =
            "none";

            document.getElementById("loginPage").style.display =
            "block";

            document.getElementById("pin").value = "";

            result.innerHTML = "";

            break;

        default:
            result.innerHTML = "Invalid Option";
    }
}